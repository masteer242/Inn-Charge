#!/bin/sh
# Joins the parts in src/ into the one page that Cloudflare serves.
cd "$(dirname "$0")" && mkdir -p public && cat src/1-page.html src/2-world.js src/3-sim.js src/4-ui.js > public/index.html
