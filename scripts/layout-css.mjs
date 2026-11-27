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
    padding: 16px 22px 14px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 9px;
    border: 3px solid #182028;
    background: radial-gradient(circle at 50% 0%, #FAF6EE 0%, #F3ECE0 100%);
  }
  .masthead {
    border-bottom: 2.5px solid #182028;
    padding-bottom: 7px;
  }
  .mast-top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-family: 'Avenir Next Condensed', sans-serif;
    font-size: 12px;
    font-weight: 800;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    margin-bottom: 3px;
  }
  .badge-edition {
    background: #B4252A;
    color: #FFF;
    padding: 2px 8px;
    border-radius: 2px;
  }
  .mast-title {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 12px;
  }
  .mast-title h1 {
    font-size: 32px;
    font-weight: 900;
    letter-spacing: -0.02em;
    line-height: 1;
    color: #121820;
  }
  .mast-date {
    font-family: 'Avenir Next Condensed', sans-serif;
    font-size: 21px;
    font-weight: 800;
    color: #B4252A;
    letter-spacing: 0.02em;
  }
  .ticker {
    margin-top: 5px;
    padding-top: 4px;
    border-top: 1px solid #C6B89F;
    display: flex;
    justify-content: space-between;
    font-family: 'Avenir Next Condensed', sans-serif;
    font-size: 12.2px;
    font-weight: 700;
    color: #2C353E;
  }
  .up { color: #17594A; font-weight: 800; }
  .warn { color: #B4252A; font-weight: 800; }
  .row-lead {
    display: grid;
    grid-template-columns: 564px 396px;
    gap: 14px;
    align-items: stretch;
  }
  .lead-box {
    border-right: 1.5px solid #C6B89F;
    padding-right: 14px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 6px;
  }
  .space-box {
    background: #132944;
    color: #F6F1E7;
    padding: 10px 13px;
    border-radius: 4px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 6px;
  }
  .kicker {
    font-family: 'Avenir Next Condensed', sans-serif;
    font-size: 11.8px;
    font-weight: 800;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    color: #B4252A;
  }
  .space-box .kicker { color: #F2B84B; }
  h2.hl-xl { font-size: 23px; line-height: 1.1; font-weight: 900; margin: 2px 0 3px; }
  h2.hl-lg { font-size: 19.5px; line-height: 1.12; font-weight: 800; margin: 2px 0 3px; }
  h3.hl-md { font-size: 17.8px; line-height: 1.13; font-weight: 800; margin: 2px 0 3px; }
  .deck { font-size: 13px; line-height: 1.25; color: #2B333C; }
  .space-box .deck { color: #DCE7F3; font-size: 12.5px; line-height: 1.23; }
  .hook {
    font-family: 'Avenir Next', sans-serif;
    font-size: 11.5px;
    font-weight: 600;
    line-height: 1.22;
    color: #4A3A28;
    border-left: 3px solid #B4252A;
    padding-left: 7px;
  }
  .space-box .hook { color: #F2B84B; border-left-color: #F2B84B; }
  .row-three {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 14px;
    padding-top: 9px;
    border-top: 2px solid #182028;
    align-items: stretch;
  }
  .col {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 6px;
    border-right: 1px solid #C6B89F;
    padding-right: 12px;
  }
  .col:last-child { border-right: none; padding-right: 0; }
  .row-bottom {
    display: grid;
    grid-template-columns: 420px 540px;
    gap: 14px;
    padding-top: 9px;
    border-top: 2px solid #182028;
    align-items: stretch;
  }
  .map-panel, .sport-panel {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 5px;
  }
  .map-panel { border-right: 1.5px solid #C6B89F; padding-right: 14px; }
  .footer {
    border-top: 1.5px solid #182028;
    padding-top: 4px;
    display: flex;
    justify-content: space-between;
    font-family: 'Avenir Next Condensed', sans-serif;
    font-size: 11.2px;
    font-weight: 700;
    letter-spacing: 0.04em;
    color: #3A3228;
    text-transform: uppercase;
  }
`;
