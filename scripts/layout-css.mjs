export const broadsheetCss = `
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body {
    width: 1024px;
    height: 1024px;
    overflow: hidden;
    background: #F5EFE4;
    color: #182028;
    font-family: 'Charter', 'Georgia', serif;
    -webkit-font-smoothing: antialiased;
  }
  .page {
    width: 1024px;
    height: 1024px;
    padding: 14px 20px 12px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 7px;
    border: 3px solid #182028;
    background: radial-gradient(circle at 50% 0%, #FAF6EE 0%, #F2EAE0 100%);
  }
  .masthead { border-bottom: 2.5px solid #182028; padding-bottom: 6px; }
  .mast-top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-family: 'Avenir Next Condensed', sans-serif;
    font-size: 11.5px;
    font-weight: 800;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    margin-bottom: 2px;
  }
  .badge-edition { background: #B4252A; color: #FFF; padding: 1.5px 8px; border-radius: 2px; }
  .mast-title { display: flex; justify-content: space-between; align-items: baseline; }
  .mast-title h1 { font-size: 31px; font-weight: 900; letter-spacing: -0.02em; line-height: 1; color: #121820; }
  .mast-date { font-family: 'Avenir Next Condensed', sans-serif; font-size: 20.5px; font-weight: 800; color: #B4252A; }
  .utc-strip {
    margin-top: 5px;
    padding: 4px 8px;
    background: #182028;
    color: #F5EFE4;
    border-radius: 2px;
    display: flex;
    justify-content: space-between;
    font-family: 'Avenir Next Condensed', sans-serif;
    font-size: 11.2px;
    font-weight: 700;
  }
  .utc-strip b { color: #F2B84B; }
  .row-top3 {
    display: grid;
    grid-template-columns: 368px 294px 294px;
    gap: 12px;
    align-items: stretch;
  }
  .card {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 5px;
    border-right: 1px solid #C6B89F;
    padding-right: 11px;
  }
  .card:last-child { border-right: none; padding-right: 0; }
  .card-dark {
    background: #132944;
    color: #F6F1E7;
    padding: 9px 11px;
    border-radius: 4px;
    border-right: none;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 5px;
  }
  .kicker {
    font-family: 'Avenir Next Condensed', sans-serif;
    font-size: 11.2px;
    font-weight: 800;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    color: #B4252A;
  }
  .card-dark .kicker { color: #F2B84B; }
  h2.hl-lg { font-size: 19px; line-height: 1.11; font-weight: 900; margin: 1px 0 3px; }
  h3.hl-md { font-size: 16.8px; line-height: 1.13; font-weight: 800; margin: 1px 0 3px; }
  .deck { font-size: 12.2px; line-height: 1.23; color: #29313A; }
  .card-dark .deck { color: #DCE7F3; font-size: 12px; }
  .hook {
    font-family: 'Avenir Next', sans-serif;
    font-size: 11px;
    font-weight: 600;
    line-height: 1.2;
    color: #4A3A28;
    border-left: 3px solid #B4252A;
    padding-left: 6px;
  }
  .card-dark .hook { color: #F2B84B; border-left-color: #F2B84B; }
  .row-mid3 {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 12px;
    padding-top: 8px;
    border-top: 2px solid #182028;
    align-items: stretch;
  }
  .row-bottom {
    display: grid;
    grid-template-columns: 424px 544px;
    gap: 12px;
    padding-top: 8px;
    border-top: 2px solid #182028;
    align-items: stretch;
  }
  .map-panel { border-right: 1.5px solid #C6B89F; padding-right: 12px; display: flex; flex-direction: column; justify-content: space-between; gap: 4px; }
  .sport-panel { display: flex; flex-direction: column; justify-content: space-between; gap: 4px; }
  .footer {
    border-top: 1.5px solid #182028;
    padding-top: 4px;
    display: flex;
    justify-content: space-between;
    font-family: 'Avenir Next Condensed', sans-serif;
    font-size: 10.8px;
    font-weight: 700;
    letter-spacing: 0.03em;
    color: #3A3228;
    text-transform: uppercase;
  }
`;
