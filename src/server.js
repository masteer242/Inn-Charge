// Inn Charge online play. Each hotel is one Durable Object that passes messages between
// the host and up to seven friends. It stores nothing except which browser owns the code.
import { DurableObject } from "cloudflare:workers";

const MAX = 8;

export class Hotel extends DurableObject {
  constructor(state, env) {
    super(state, env);
    this.rate = new Map();
  }

  peers() {
    return this.ctx.getWebSockets().map((ws) => [ws, ws.deserializeAttachment()]).filter(([ws, a]) => a && ws.readyState === 1);
  }

  async fetch(request) {
    const token = new URL(request.url).searchParams.get("host");
    const [client, server] = Object.values(new WebSocketPair());
    this.ctx.acceptWebSocket(server);
    const refuse = (m) => {
      server.send("|" + JSON.stringify({ k: "err", m }));
      server.close(4000, "refused");
      return new Response(null, { status: 101, webSocket: client });
    };
    let id;
    if (token) {
      const owner = await this.ctx.storage.get("owner");
      if (owner && owner !== token) return refuse("That code belongs to another hotel.");
      if (!owner) await this.ctx.storage.put("owner", token.slice(0, 64));
      id = "h";
      // a host that reconnects replaces its old connection
      for (const [ws, a] of this.peers()) if (a.id === "h") { ws.serializeAttachment(null); ws.close(4001, "replaced"); this.tell("h", { k: "out", id: "h" }); }
    } else {
      const now = this.peers();
      if (!now.some(([, a]) => a.id === "h")) return refuse("No hotel is open with that code. Ask your friend to open theirs first.");
      if (now.length >= MAX) return refuse("That hotel is full.");
      const n = ((await this.ctx.storage.get("n")) || 0) + 1;
      await this.ctx.storage.put("n", n);
      id = "p" + n;
    }
    server.serializeAttachment({ id });
    server.send("|" + JSON.stringify({ k: "hi", id, host: id === "h", peers: this.peers().map(([, a]) => a.id) }));
    this.tell(id, { k: "in", id });
    return new Response(null, { status: 101, webSocket: client });
  }

  tell(except, msg) {
    const text = "|" + JSON.stringify(msg);
    for (const [ws, a] of this.peers()) if (a.id !== except) try { ws.send(text); } catch {}
  }

  webSocketMessage(ws, message) {
    const me = ws.deserializeAttachment();
    if (!me || typeof message !== "string") return;
    if (message.length > (me.id === "h" ? 400000 : 16000)) return;
    // no more than about 120 messages a second from one player
    const now = Date.now(), r = this.rate.get(me.id) || { t: now, n: 0 };
    if (now - r.t > 1000) { r.t = now; r.n = 0; }
    this.rate.set(me.id, r);
    if (++r.n > 120) return;
    const i = message.indexOf("|");
    if (i < 0 || i > 12) return;
    const to = message.slice(0, i), text = me.id + message.slice(i);
    for (const [peer, a] of this.peers()) if (a.id !== me.id && (!to || a.id === to)) try { peer.send(text); } catch {}
  }

  leave(ws) {
    const me = ws.deserializeAttachment();
    if (!me) return;
    ws.serializeAttachment(null);
    this.rate.delete(me.id);
    this.tell(me.id, { k: "out", id: me.id });
  }
  webSocketClose(ws) { this.leave(ws); try { ws.close(); } catch {} }
  webSocketError(ws) { this.leave(ws); }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const m = url.pathname.match(/^\/room\/([A-Z0-9]{5})$/);
    if (!m) return env.ASSETS.fetch(request);
    if (request.headers.get("Upgrade") !== "websocket") return new Response("This address is for the game.", { status: 426 });
    const origin = request.headers.get("Origin");
    if (origin && new URL(origin).host !== url.host) return new Response("Not allowed", { status: 403 });
    return env.HOTEL.getByName(m[1]).fetch(request);
  },
};
