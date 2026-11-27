export const tradeScene = `
<svg viewBox="0 0 356 84" width="100%" height="84" xmlns="http://www.w3.org/2000/svg">
  <rect width="356" height="84" rx="3" fill="#EFE6D5" stroke="#D2C3A8"/>
  <!-- Sea & Cargo Ship -->
  <path d="M6 68 Q48 62 90 68 T162 68 L162 79 L6 79 Z" fill="#17406D" opacity="0.2"/>
  <path d="M14 62 L116 62 L107 74 L22 74 Z" fill="#182028"/>
  <rect x="24" y="47" width="18" height="15" fill="#B4252A"/>
  <rect x="44" y="42" width="18" height="20" fill="#17406D"/>
  <rect x="64" y="47" width="18" height="15" fill="#AD5E12"/>
  <rect x="86" y="38" width="15" height="24" fill="#2C3A47"/>
  <!-- Tariff Gate -->
  <rect x="130" y="12" width="11" height="64" fill="#B4252A"/>
  <path d="M130 24 L141 16 M130 40 L141 32 M130 56 L141 48 M130 72 L141 64" stroke="#FAF6EE" stroke-width="2"/>
  <text x="65" y="21" font-family="Avenir Next Condensed, sans-serif" font-size="10.8" font-weight="800" fill="#B4252A" text-anchor="middle">14 PARTNERS HIT</text>
  <!-- Bars -->
  <g font-family="Avenir Next Condensed, sans-serif" font-weight="800">
    <text x="152" y="22" font-size="11" fill="#182028">CHINA (+20%–40%)</text>
    <rect x="242" y="12" width="102" height="12" rx="2" fill="#D8CCB6"/>
    <rect x="242" y="12" width="92" height="12" rx="2" fill="#B4252A"/>
    <text x="152" y="44" font-size="11" fill="#182028">EU &amp; JAPAN (15%)</text>
    <rect x="242" y="34" width="102" height="12" rx="2" fill="#D8CCB6"/>
    <rect x="242" y="34" width="46" height="12" rx="2" fill="#17406D"/>
    <text x="152" y="69" font-size="11" fill="#3B3228">US Q3 GDP <tspan fill="#17594A">+4.3%</tspan> · PCE <tspan fill="#B4252A">3.3%</tspan></text>
  </g>
</svg>`;

export const paradeStormScene = `
<svg viewBox="0 0 284 84" width="100%" height="84" xmlns="http://www.w3.org/2000/svg">
  <rect width="284" height="84" rx="3" fill="#1B2D42"/>
  <!-- NYC Skyline Silhouette -->
  <rect x="14" y="42" width="16" height="36" fill="#0E1A28"/>
  <rect x="34" y="26" width="18" height="52" fill="#0E1A28"/>
  <polygon points="43,12 40,26 46,26" fill="#0E1A28"/>
  <rect x="56" y="36" width="16" height="42" fill="#0E1A28"/>
  <!-- Grounded Parade Balloon + Nor'easter Wind Gusts -->
  <ellipse cx="108" cy="40" rx="20" ry="14" fill="#E05353"/>
  <line x1="98" y1="53" x2="92" y2="74" stroke="#F2B84B" stroke-width="1.5"/>
  <line x1="118" y1="53" x2="122" y2="74" stroke="#F2B84B" stroke-width="1.5"/>
  <path d="M78 22 Q108 16 136 24 M84 30 Q114 25 142 32" fill="none" stroke="#8ECAE6" stroke-width="2" stroke-linecap="round"/>
  <g font-family="Avenir Next Condensed, sans-serif">
    <text x="150" y="27" font-size="11.5" font-weight="800" fill="#F2B84B">100TH MACY'S PARADE</text>
    <text x="150" y="45" font-size="13.5" font-weight="800" fill="#FFFFFF">Moved to Saturday</text>
    <text x="150" y="61" font-size="10.5" fill="#BFD7EA">NYC Nor'easter High Winds</text>
    <text x="150" y="74" font-size="10.2" fill="#90B8D8">&amp; East Coast Power Outages</text>
  </g>
</svg>`;

export const spaceIssScene = `
<svg viewBox="0 0 284 84" width="100%" height="84" xmlns="http://www.w3.org/2000/svg">
  <rect width="284" height="84" rx="3" fill="#0D1F36"/>
  <path d="M-10 88 Q142 52 294 88 Z" fill="#1D5288"/>
  <path d="M-10 88 Q142 60 294 88 Z" fill="#103257"/>
  <!-- ISS + Progress 97 -->
  <g transform="translate(64, 36)">
    <rect x="-22" y="-3.5" width="44" height="7" fill="#EAEFF5"/>
    <rect x="-32" y="-13" width="8" height="26" fill="#5DA9E9"/>
    <rect x="24" y="-13" width="8" height="26" fill="#5DA9E9"/>
    <circle cx="0" cy="0" r="4" fill="#F2B84B"/>
  </g>
  <text x="64" y="64" font-family="Avenir Next Condensed, sans-serif" font-size="10.8" font-weight="800" fill="#A8D5FF" text-anchor="middle">ISS + PROGRESS 97 (3T)</text>
  <!-- Electron #101 -->
  <g transform="translate(216, 36)">
    <path d="M0 -18 L6 4 L-6 4 Z" fill="#FFFFFF"/>
    <path d="M-4 4 L0 15 L4 4 Z" fill="#FF6B35"/>
  </g>
  <text x="216" y="64" font-family="Avenir Next Condensed, sans-serif" font-size="10.8" font-weight="800" fill="#FFD166" text-anchor="middle">ELECTRON #101 · MAHIA NZ</text>
</svg>`;
