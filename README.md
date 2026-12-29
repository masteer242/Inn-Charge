# Inn Charge

A first-person hotel game that runs in the browser, alone or with up to seven friends.

- `src/` holds the game in parts. After changing one, run `./build.sh`, which writes `public/index.html` and `public/sw.js`.
- `src/server.js` is the online server. Each open hotel is one Durable Object that passes messages between the host and friends. The host's browser runs the hotel.
- `public/` is what Cloudflare serves. `sw.js` keeps a copy in the browser so the game opens without internet.
- Every push to `main` deploys to Cloudflare.

To try it on your own computer: `npx wrangler dev`.

The city (streets, towers, casino building, people, traffic, big projects) is in `src/4c-city.js`. Shops, casino games, jobs, fishing, the arcade, shares and businesses are in `src/5b-fun.js`.

## CrazyGames version

`python3 build-crazygames.py` makes `dist/inn-charge-crazygames.zip`: no casino, no online play, reward videos through the CrazyGames SDK (`src/4g-boost.js`). The website version does not include any of that.
