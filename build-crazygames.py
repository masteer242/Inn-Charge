#!/usr/bin/env python3
"""Makes the CrazyGames version: dist/crazygames/ and dist/inn-charge-crazygames.zip. The website is not touched."""
import os, re, shutil, subprocess, zipfile
os.chdir(os.path.dirname(os.path.abspath(__file__)))
subprocess.run(['sh', './build.sh'], check=True)
out = 'dist/crazygames'
shutil.rmtree(out, ignore_errors=True)
os.makedirs(out)
for n in ('three.min.js', 'icon.svg'): shutil.copy('public/' + n, out)
shutil.copytree('public/fonts', out + '/fonts')
page = open('public/index.html').read()
i, j = page.rindex('<script>'), page.rindex('</script>')
head, js = page[:i], page[i + 8:j]
# no gambling, no website-only features, and a boss name that belongs to this game
SWAPS = [('Slots, roulette, blackjack, plinko and goose racing', 'Six arcade machines, two fairground games and a bar'), ('Slots, roulette, blackjack, plinko and goose racing.', 'Arcade machines and fairground games.'),
         ('I put ten pounds on goose number three.', 'I nearly beat the high score on Space Geese.'), ('Champagne', 'Sparkling juice'), ('Goosezilla', 'Queen Honk'), ('Casino', 'Funhouse'), ('casino', 'funhouse')]
a, b = js.index('function slotsGame('), js.index('/* ---------- Fishing')
js = js[:a] + 'const casGame=()=>{};\n' + js[b:]
for a, b in SWAPS: js = js.replace(a, b)
head = head.replace('<link rel="manifest" href="manifest.webmanifest">', '')
boot = '''<script>window.INN_CG=1;(async()=>{const S=window.CrazyGames&&window.CrazyGames.SDK;if(S){try{await S.init();if(S.environment!=='disabled')window.INN_SDK=S;try{S.game.loadingStart();}catch(e){}}catch(e){}}const s=document.createElement('script');s.src='game.js';s.onload=()=>{try{S&&S.game.loadingStop();}catch(e){}};document.body.appendChild(s);})();</script>
</body>
</html>
'''
head = head.replace('<script src="three.min.js"></script>', '<script src="https://sdk.crazygames.com/crazygames-sdk-v3.js"></script>\n<script src="three.min.js"></script>')
open(out + '/index.html', 'w').write(head + boot)
# the test handle stays available on localhost only
js = js.replace('window.innDebug={', "if(/^(localhost|127\\.0\\.0\\.1)$/.test(location.hostname))window.innDebug={", 1)
open(out + '/game.js', 'w').write(js)
z = 'dist/inn-charge-crazygames.zip'
with zipfile.ZipFile(z, 'w', zipfile.ZIP_DEFLATED) as f:
    for d, _, fs in os.walk(out):
        for n in fs:
            p = os.path.join(d, n); f.write(p, os.path.relpath(p, out))
print(z, round(os.path.getsize(z) / 1e6, 2), 'MB')
