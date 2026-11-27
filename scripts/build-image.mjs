import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spaceArt, tradeArt } from './illustrations.mjs';
import { banksArt, conflictArt, mapAndSportArt, societyArt } from './illustrations-extra.mjs';
import { broadsheetCss } from './layout-css.mjs';

const rootDir = fileURLToPath(new URL('..', import.meta.url));
const outPng = join(rootDir, 'entry.png');
const thumbPng = process.env.THUMB_OUT || '';

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<style>${broadsheetCss}</style>
</head>
<body>
  <div class="page">
    <header class="masthead">
      <div class="mast-top">
        <span><span class="badge-edition">WORLD BRIEFING</span> &nbsp; ONE DAY · SIX REGIONS · VERIFIED DISPATCHES</span>
        <span>AMERICAS · EUROPE · MIDDLE EAST · ASIA-PACIFIC · ORBIT</span>
      </div>
      <div class="mast-title">
        <h1>THE WORLD DISPATCH</h1>
        <span class="mast-date">THURSDAY · 26 NOVEMBER 2026</span>
      </div>
      <div class="ticker">
        <span>US TARIFFS: <b class="warn">14 PARTNERS (15%–40%)</b></span>
        <span>US Q3 GDP: <b class="up">+4.3% REVISED</b></span>
        <span>BANK OF KOREA: <b class="warn">3.25% (▲25bp)</b></span>
        <span>UK NET MIGRATION: <b class="up">77,000 (1997 LOW)</b></span>
        <span>ASIAN STOCKS: <b class="up">NIKKEI &amp; KOSPI REBOUND</b></span>
      </div>
    </header>

    <section class="row-lead">
      <article class="lead-box">
        <div>
          <div class="kicker">① GLOBAL TRADE &amp; MACRO · WASHINGTON · BEIJING · BRUSSELS · TOKYO</div>
          <h2 class="hl-xl">US Unveils Tariffs on 14 Partners; China &amp; Japan Push Back</h2>
          <p class="deck">Fresh Section 301 duties add 20%–40% on Chinese goods and a 15% baseline on EU imports over industrial overcapacity, colliding with revised 4.3% US GDP and sticky 3.3% Core PCE.</p>
        </div>
        ${tradeArt}
        <div class="hook">Read deeper: Why booming 4.3% growth and new tariff walls are forcing traders to rethink 2027 rate cuts.</div>
      </article>

      <article class="space-box">
        <div>
          <div class="kicker">② ORBITAL FRONTIER · ISS · MAHIA NZ · LOW EARTH ORBIT</div>
          <h2 class="hl-lg">Progress 97 Docks at ISS &amp; Rocket Lab Hits #101 Amid 1M-Sat AI Clash</h2>
          <p class="deck">Three tons of cargo arrive for Expedition 75 and Electron launches its 101st mission, as astronomers protest SpaceX's newly cleared 1M-satellite "Starmind" orbital AI compute fleet.</p>
        </div>
        ${spaceArt}
        <div class="hook">Solar AI data centers in space promise boundless compute—at the risk of crowded skies.</div>
      </article>
    </section>

    <section class="row-three">
      <article class="col">
        <div>
          <div class="kicker" style="color:#17406D">③ CENTRAL BANKS · EU &amp; SEOUL</div>
          <h3 class="hl-md">EU Picks Hernández de Cos for ECB; Korea Hikes to 3.25%</h3>
          <p class="deck">EU leaders tap Spain's ex-central bank chief to succeed Lagarde in Feb 2027, while Seoul lifts rates on surging AI chip exports.</p>
        </div>
        ${banksArt}
        <div class="hook" style="border-left-color:#17406D">Korea upgrades 2026 GDP growth to 3.9% as semiconductor demand surges.</div>
      </article>

      <article class="col">
        <div>
          <div class="kicker">④ SECURITY · YEMEN &amp; UKRAINE</div>
          <h3 class="hl-md">Saudi Coalition Strikes Yemen; Kyiv Warns of Grid Blitz</h3>
          <p class="deck">Intensive airstrikes hit Sanaa, Hodeidah and Taiz amid Gulf drone clashes, while Zelenskyy warns Russia readies major energy-grid attacks.</p>
        </div>
        ${conflictArt}
        <div class="hook">Critical power grids and Red Sea fuel infrastructure face simultaneous escalation.</div>
      </article>

      <article class="col">
        <div>
          <div class="kicker" style="color:#17594A">⑤ SOCIETY &amp; CLIMATE · UK &amp; GLOBAL</div>
          <h3 class="hl-md">UK Net Migration Plunges to 77k; Banks Lag on Clean Power</h3>
          <p class="deck">Stricter visas cut UK net migration over 60% to a post-1997 low, while a study finds 65 top banks lend just $0.72 green per $1 fossil.</p>
        </div>
        ${societyArt}
        <div class="hook" style="border-left-color:#17594A">Post-COP31 scrutiny intensifies as bank fossil lending still outpaces renewables.</div>
      </article>
    </section>

    <section class="row-bottom">
      <div class="map-panel">
        <div>
          <div class="kicker" style="color:#182028">GLOBAL DATELINE · WHERE 26 NOVEMBER UNFOLDED</div>
          <h3 class="hl-md">Six Stories Shaping Every Time Zone</h3>
        </div>
        ${mapAndSportArt.map}
      </div>

      <article class="sport-panel">
        <div>
          <div class="kicker" style="color:#17594A">⑥ WORLD SPORT · MELBOURNE · DALLAS · DETROIT</div>
          <h3 class="hl-md">Sinner Ruled Out of Australian Open; Eagles Stage Historic 21-Pt Rally</h3>
          <p class="deck">World No. 2 Jannik Sinner will miss January's Grand Slam in Melbourne following knee surgery in Finland, while Philadelphia stuns Dallas 39–38 on a 59-yard kick with 0:02 left.</p>
        </div>
        ${mapAndSportArt.sport}
        <div class="hook" style="border-left-color:#17594A">Largest comeback in NFL Thanksgiving history caps a dramatic tripleheader alongside Chicago's 39–35 win.</div>
      </article>
    </section>

    <footer class="footer">
      <span>26 NOVEMBER 2026 · GLOBAL NEWS IN ONE IMAGE</span>
      <span>TRADE · SPACE &amp; AI · MONETARY POLICY · SECURITY · DEMOGRAPHICS &amp; CLIMATE · SPORT</span>
    </footer>
  </div>
</body>
</html>`;

const tmp = mkdtempSync(join(tmpdir(), 'news26-'));
const htmlFile = join(tmp, 'index.html');
const rawShot = join(tmp, 'raw.png');
writeFileSync(htmlFile, html, 'utf8');

const chrome = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
execFileSync(chrome, [
  '--headless=new',
  '--disable-gpu',
  '--hide-scrollbars',
  '--force-device-scale-factor=2',
  '--window-size=1024,1040',
  `--screenshot=${rawShot}`,
  `file://${htmlFile}`,
], { stdio: 'ignore' });

execFileSync('python3', [
  '-c',
  `
import sys
from PIL import Image, ImageFilter
im = Image.open(sys.argv[1]).convert("RGB")
im = im.crop((0, 0, 2048, 2048))
im1024 = im.resize((1024, 1024), Image.Resampling.LANCZOS)
im1024 = im1024.filter(ImageFilter.UnsharpMask(radius=0.8, percent=65, threshold=2))
q = im1024.quantize(colors=256, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.FLOYDSTEINBERG)
q.save(sys.argv[2], format="PNG", optimize=True)
import os
if os.path.getsize(sys.argv[2]) > 1000000:
    im1024.save(sys.argv[2], format="JPEG", quality=92, optimize=True)
if sys.argv[3]:
    im1024.resize((300, 300), Image.Resampling.LANCZOS).save(sys.argv[3], format="PNG", optimize=True)
print("Saved:", sys.argv[2], "bytes:", os.path.getsize(sys.argv[2]), "size:", Image.open(sys.argv[2]).size)
`,
  rawShot,
  outPng,
  thumbPng,
], { stdio: 'inherit' });

rmSync(tmp, { recursive: true, force: true });
