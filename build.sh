#!/bin/sh
# Joins the parts in src/ into the one page that Cloudflare serves.
cd "$(dirname "$0")" && mkdir -p public && cat src/1-page.html src/2-world.js src/2b-gfx.js src/2c-sound.js src/2d-body.js src/3-sim.js src/4-out.js src/4b-town.js src/4c-city.js src/4d-life.js src/4e-extra.js src/4f-mad.js src/4g-boost.js src/5-games.js src/5b-fun.js src/6-net.js src/7-ui.js > public/index.html
# a new version number makes browsers fetch the new page
sed "s/__V__/$(cksum public/index.html | cut -d' ' -f1)/" src/sw.js > public/sw.js
