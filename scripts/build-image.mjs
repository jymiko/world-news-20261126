import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { paradeStormScene, spaceIssScene, tradeScene } from './scenes-top.mjs';
import { africaAsiaScene, banksUkScene, conflictScene, sportChessScene, worldMap9 } from './scenes-bottom.mjs';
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
        <span><span class="badge-edition">GLOBAL EDITION</span> &nbsp; ONE DAY'S WORLD NEWS · 8 STORY BEATS</span>
        <span>AMERICAS · EUROPE · MIDEAST · AFRICA · ASIA-PACIFIC · ORBIT</span>
      </div>
      <div class="mast-title">
        <h1>THE WORLD DISPATCH</h1>
        <span class="mast-date">THURSDAY · 26 NOVEMBER 2026</span>
      </div>
      <div class="utc-strip">
        <span>TARIFFS <b>14 PARTNERS</b></span>
        <span>US GDP <b>+4.3%</b></span>
        <span>BOK <b>3.25%</b></span>
        <span>UK MIGRATION <b>77,000</b></span>
        <span>ELECTRON <b>#101</b></span>
        <span>CHESS <b>1.5–1.5</b></span>
        <span>EAGLES <b>39–38</b></span>
      </div>
    </header>

    <section class="row-top3">
      <article class="card">
        <div>
          <div class="kicker">① GLOBAL TRADE · US · CHINA · EU · JAPAN · INDIA</div>
          <h2 class="hl-lg">US Proposes 15%–40% Tariffs on 14 Partners; Asia &amp; EU Push Back</h2>
          <p class="deck">Fresh Section 301 duties target industrial overcapacity as Tokyo, Beijing and New Delhi respond, colliding with revised +4.3% US Q3 GDP and 3.3% Core PCE.</p>
        </div>
        ${tradeScene}
        <div class="hook">Hotter US growth + broad tariff walls reshape 2027 rate and supply-chain bets.</div>
      </article>

      <article class="card">
        <div>
          <div class="kicker" style="color:#1B2D42">② US EAST COAST · NEW YORK STORM</div>
          <h3 class="hl-md">Nor'easter Postpones 100th Macy's Parade to Saturday</h3>
          <p class="deck">Fierce holiday gales ground giant balloons in Manhattan for the centenary march and knock out power to hundreds of thousands.</p>
        </div>
        ${paradeStormScene}
        <div class="hook" style="border-left-color:#1B2D42">A rare centenary weather delay disrupts peak US holiday travel.</div>
      </article>

      <article class="card-dark">
        <div>
          <div class="kicker">③ SPACEFLIGHT · ORBIT &amp; NEW ZEALAND</div>
          <h3 class="hl-md">Progress 97 Docks at ISS; Rocket Lab Launches 101st Electron</h3>
          <p class="deck">Three tons of supplies reach Expedition 75 in orbit as Mahia's "Night Owls Never Sleep" flight deploys a Synspective radar satellite.</p>
        </div>
        ${spaceIssScene}
        <div class="hook">Two hemispheres log back-to-back orbital cargo and commercial SAR milestones.</div>
      </article>
    </section>

    <section class="row-mid3">
      <article class="card">
        <div>
          <div class="kicker" style="color:#17406D">④ EUROPE, UK &amp; KOREA · POLICY &amp; VISAS</div>
          <h3 class="hl-md">EU Taps De Cos for ECB; Korea Hikes to 3.25%; UK Migration 77k</h3>
          <p class="deck">Spain's Pablo Hernández de Cos will succeed Lagarde in 2027; Seoul lifts rates on AI chip exports while tighter visas slash UK net migration 60%+.</p>
        </div>
        ${banksUkScene}
        <div class="hook" style="border-left-color:#17406D">Diverging central banks and Britain's lowest migration since 1997 redraw policy.</div>
      </article>

      <article class="card">
        <div>
          <div class="kicker">⑤ CONFLICT · YEMEN &amp; UKRAINE</div>
          <h3 class="hl-md">Saudi Coalition Strikes Yemen; Kyiv Warns of Winter Grid Blitz</h3>
          <p class="deck">Airstrikes hit Sanaa, Hodeidah and Taiz amid cross-border drone fire, while Zelenskyy warns Russia is preparing major attacks on power infrastructure.</p>
        </div>
        ${conflictScene}
        <div class="hook">Energy corridors from the Red Sea to Eastern Europe face heightened winter risk.</div>
      </article>

      <article class="card">
        <div>
          <div class="kicker" style="color:#17594A">⑥⑦ AFRICA, SOUTH ASIA &amp; AMERICAS</div>
          <h3 class="hl-md">Uganda Tests mRNA Ebola Shot; Banks Lag on Post-COP31 Finance</h3>
          <p class="deck">Kampala starts Africa's first Bundibugyo mRNA trial and South Africa opens Vaal Dam (&gt;113%), as India wins $1.5B green backing and Argentina slips into recession.</p>
        </div>
        ${africaAsiaScene}
        <div class="hook" style="border-left-color:#17594A">Study: 65 top global banks still lend just $0.72 to clean energy per $1 for fossil fuels.</div>
      </article>
    </section>

    <section class="row-bottom">
      <div class="map-panel">
        <div>
          <div class="kicker" style="color:#182028">GLOBAL DATELINE · 8 STORY BEATS MAPPED ON 26 NOVEMBER 2026</div>
          <h3 class="hl-md">Where Thursday's Stories Unfolded</h3>
        </div>
        ${worldMap9}
      </div>

      <article class="sport-panel">
        <div>
          <div class="kicker" style="color:#17594A">⑧ WORLD SPORT &amp; CHESS · GENEVA · MELBOURNE · DALLAS</div>
          <h3 class="hl-md">Gukesh–Sindarov Level at 1.5; Sinner Misses Aus Open; Eagles Rally 21 Pts</h3>
          <p class="deck">Defending champion D. Gukesh holds Game 3 in a 60-move Geneva battle; World No. 2 Jannik Sinner is ruled out of January's Australian Open after knee surgery; Philadelphia stuns Dallas 39–38 on a 59-yard kick.</p>
        </div>
        ${sportChessScene}
        <div class="hook" style="border-left-color:#17594A">From five-hour championship chess in Switzerland to the largest comeback in NFL Thanksgiving history.</div>
      </article>
    </section>

    <footer class="footer">
      <span>THURSDAY 26 NOVEMBER 2026 (4TH THU OF NOV · POST-COP31 · FIDE WCC GAME 3)</span>
      <span>GLOBAL SUMMARY · 8 STORY BEATS · EVENTS OF 26 NOV 2026</span>
    </footer>
  </div>
</body>
</html>`;

const tmp = mkdtempSync(join(tmpdir(), 'news26-v2-'));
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
import os, sys
from PIL import Image, ImageFilter
im = Image.open(sys.argv[1]).convert("RGB").crop((0, 0, 2048, 2048))
im1024 = im.resize((1024, 1024), Image.Resampling.LANCZOS)
im1024 = im1024.filter(ImageFilter.UnsharpMask(radius=0.75, percent=55, threshold=2))
im1024.save(sys.argv[2], format="PNG", optimize=True, compress_level=9)
if os.path.getsize(sys.argv[2]) > 980000:
    q = im1024.quantize(colors=256, method=Image.Quantize.FASTOCTREE, dither=Image.Dither.NONE)
    q.save(sys.argv[2], format="PNG", optimize=True, compress_level=9)
if sys.argv[3]:
    im1024.resize((300, 300), Image.Resampling.LANCZOS).save(sys.argv[3], format="PNG", optimize=True)
print("Saved:", sys.argv[2], "bytes:", os.path.getsize(sys.argv[2]), "size:", Image.open(sys.argv[2]).size)
`,
  rawShot,
  outPng,
  thumbPng,
], { stdio: 'inherit' });

rmSync(tmp, { recursive: true, force: true });
