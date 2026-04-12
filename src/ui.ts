export function buildUI(proxySecret: string): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="description" content="Test prayer times, Qibla, Hijri conversion, Islamic holidays, 99 Names of Allah, and Zakat calculations in one place." />
  <title>Islamic Toolkit API - Interactive Tester</title>
  <link rel="icon" type="image/svg+xml" href="/logo.svg" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;700&family=IBM+Plex+Sans+Arabic:wght@400;600&display=swap" rel="stylesheet" />
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --bg: #051b1a;
      --bg-soft: #0d2826;
      --panel: rgba(9, 34, 33, 0.82);
      --panel-strong: rgba(12, 42, 40, 0.96);
      --line: rgba(180, 240, 222, 0.12);
      --line-strong: rgba(180, 240, 222, 0.24);
      --text: #effcf6;
      --muted: #9ed3c5;
      --accent: #4ad8b0;
      --accent-strong: #1db389;
      --accent-soft: rgba(74, 216, 176, 0.18);
      --warm: #f1d08b;
      --danger: #ff8f8f;
      --shadow: 0 30px 80px rgba(0, 0, 0, 0.35);
      --radius: 22px;
      --radius-sm: 14px;
    }

    body {
      min-height: 100vh;
      color: var(--text);
      font-family: 'Space Grotesk', system-ui, sans-serif;
      background:
        radial-gradient(circle at 20% 0%, rgba(74, 216, 176, 0.18), transparent 36%),
        radial-gradient(circle at 100% 20%, rgba(241, 208, 139, 0.14), transparent 28%),
        linear-gradient(180deg, #06201e 0%, #041514 100%);
      overflow-x: hidden;
    }

    body::before {
      content: '';
      position: fixed;
      inset: 0;
      pointer-events: none;
      background-image:
        linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px);
      background-size: 28px 28px;
      mask-image: radial-gradient(circle at center, black, transparent 75%);
      opacity: 0.25;
    }

    .shell {
      width: min(1100px, calc(100% - 32px));
      margin: 0 auto;
      padding: 32px 0 56px;
    }

    .hero {
      border: 1px solid var(--line-strong);
      border-radius: 28px;
      background: linear-gradient(160deg, rgba(14, 48, 46, 0.94), rgba(8, 26, 25, 0.88));
      box-shadow: var(--shadow);
      overflow: hidden;
      position: relative;
      margin-bottom: 22px;
    }

    .hero::after {
      content: '';
      position: absolute;
      inset: auto -10% -45% auto;
      width: 360px;
      height: 360px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(241, 208, 139, 0.18), transparent 60%);
      pointer-events: none;
    }

    .hero-inner {
      display: grid;
      grid-template-columns: 96px 1fr;
      gap: 20px;
      align-items: center;
      padding: 30px;
      position: relative;
      z-index: 1;
    }

    .hero-logo {
      width: 96px;
      height: 96px;
      border-radius: 26px;
      box-shadow: 0 18px 40px rgba(0,0,0,0.28);
      background: rgba(255,255,255,0.04);
      padding: 10px;
    }

    .eyebrow {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      font-size: 12px;
      letter-spacing: 0.18em;
      text-transform: uppercase;
      color: var(--warm);
      margin-bottom: 12px;
    }

    .eyebrow::before {
      content: '';
      width: 34px;
      height: 1px;
      background: linear-gradient(90deg, transparent, var(--warm));
    }

    h1 {
      font-size: clamp(34px, 5vw, 56px);
      line-height: 0.95;
      margin-bottom: 14px;
      letter-spacing: -0.05em;
    }

    .hero-copy p {
      max-width: 720px;
      color: var(--muted);
      font-size: 16px;
      line-height: 1.65;
      margin-bottom: 18px;
    }

    .hero-meta {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
    }

    .pill {
      border: 1px solid var(--line-strong);
      border-radius: 999px;
      padding: 8px 14px;
      background: rgba(255,255,255,0.03);
      color: var(--muted);
      font-size: 13px;
    }

    .config-card,
    .panel-shell {
      border: 1px solid var(--line-strong);
      border-radius: var(--radius);
      background: var(--panel);
      backdrop-filter: blur(14px);
      box-shadow: var(--shadow);
    }

    .config-card {
      padding: 20px;
      margin-bottom: 18px;
    }

    .config-grid {
      display: grid;
      grid-template-columns: 1fr auto auto;
      gap: 14px;
      align-items: end;
    }

    label {
      display: block;
      font-size: 12px;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: var(--muted);
      margin-bottom: 8px;
    }

    input,
    select,
    button,
    textarea {
      font: inherit;
    }

    input,
    select {
      width: 100%;
      padding: 13px 14px;
      border-radius: 14px;
      border: 1px solid rgba(255,255,255,0.09);
      background: rgba(1, 13, 12, 0.7);
      color: var(--text);
      outline: none;
      transition: border-color 0.18s ease, transform 0.18s ease, box-shadow 0.18s ease;
    }

    input:focus,
    select:focus {
      border-color: rgba(74, 216, 176, 0.7);
      box-shadow: 0 0 0 4px rgba(74, 216, 176, 0.12);
    }

    .note {
      margin-top: 8px;
      color: var(--muted);
      font-size: 13px;
      line-height: 1.5;
    }

    .btn,
    .ghost-btn {
      border-radius: 14px;
      border: 1px solid transparent;
      cursor: pointer;
      transition: transform 0.15s ease, border-color 0.15s ease, background 0.15s ease;
      white-space: nowrap;
    }

    .btn {
      padding: 13px 18px;
      background: linear-gradient(135deg, var(--accent), var(--accent-strong));
      color: #062a21;
      font-weight: 700;
      box-shadow: 0 16px 24px rgba(29, 179, 137, 0.22);
    }

    .btn:hover,
    .ghost-btn:hover {
      transform: translateY(-1px);
    }

    .ghost-btn {
      padding: 13px 14px;
      border-color: var(--line-strong);
      background: rgba(255,255,255,0.03);
      color: var(--text);
    }

    .tabs {
      display: grid;
      grid-template-columns: repeat(6, minmax(0, 1fr));
      gap: 10px;
      margin-bottom: 16px;
    }

    .tab-btn {
      padding: 14px 10px;
      border-radius: 18px;
      border: 1px solid var(--line-strong);
      background: rgba(255,255,255,0.03);
      color: var(--muted);
      cursor: pointer;
      text-align: center;
      transition: all 0.18s ease;
    }

    .tab-btn strong {
      display: block;
      color: var(--text);
      font-size: 13px;
      margin-top: 6px;
    }

    .tab-btn span {
      font-size: 20px;
      display: block;
    }

    .tab-btn.active {
      background: linear-gradient(180deg, rgba(74, 216, 176, 0.18), rgba(74, 216, 176, 0.08));
      border-color: rgba(74, 216, 176, 0.45);
      box-shadow: inset 0 0 0 1px rgba(74, 216, 176, 0.14);
    }

    .panel-shell {
      padding: 24px;
    }

    .panel {
      display: none;
    }

    .panel.active {
      display: block;
      animation: fadeIn 0.24s ease;
    }

    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(6px); }
      to { opacity: 1; transform: translateY(0); }
    }

    .panel-header {
      display: flex;
      justify-content: space-between;
      gap: 20px;
      margin-bottom: 18px;
      align-items: flex-start;
    }

    .panel-title {
      font-size: 26px;
      letter-spacing: -0.04em;
      margin-bottom: 6px;
    }

    .panel-subtitle {
      color: var(--muted);
      max-width: 640px;
      line-height: 1.6;
      font-size: 14px;
    }

    .panel-badge {
      border: 1px solid var(--line-strong);
      border-radius: 999px;
      padding: 8px 12px;
      color: var(--warm);
      font-size: 12px;
      white-space: nowrap;
    }

    .form-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 14px;
      margin-bottom: 16px;
    }

    .form-grid.three {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }

    .form-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      align-items: center;
      margin-bottom: 18px;
    }

    .status-bar {
      display: none;
      align-items: center;
      justify-content: space-between;
      gap: 14px;
      padding: 12px 14px;
      border-radius: 16px;
      background: rgba(255,255,255,0.03);
      border: 1px solid var(--line);
      margin-bottom: 16px;
      color: var(--muted);
      font-size: 13px;
    }

    .status-bar.show {
      display: flex;
    }

    .error-banner {
      display: none;
      margin-bottom: 16px;
      border-radius: 16px;
      border: 1px solid rgba(255, 143, 143, 0.3);
      background: rgba(120, 24, 24, 0.3);
      color: #ffd3d3;
      padding: 14px 16px;
      line-height: 1.55;
    }

    .error-banner.show {
      display: block;
    }

    .result-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 12px;
      margin-bottom: 16px;
    }

    .result-card,
    .highlight-card,
    .timeline-card,
    .name-card {
      border: 1px solid var(--line);
      background: rgba(255,255,255,0.03);
      border-radius: 18px;
      padding: 16px;
    }

    .result-card small,
    .metric-label {
      display: block;
      color: var(--muted);
      margin-bottom: 6px;
      font-size: 12px;
      text-transform: uppercase;
      letter-spacing: 0.14em;
    }

    .result-card strong,
    .metric-value {
      font-size: 22px;
      letter-spacing: -0.04em;
    }

    .sub-value {
      margin-top: 6px;
      color: var(--warm);
      font-size: 13px;
    }

    .highlight-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 14px;
      margin-bottom: 16px;
    }

    .highlight-card {
      background: linear-gradient(160deg, rgba(74, 216, 176, 0.12), rgba(255,255,255,0.03));
    }

    .timeline {
      display: flex;
      flex-direction: column;
      gap: 12px;
      margin-bottom: 16px;
    }

    .timeline-card {
      display: grid;
      grid-template-columns: 120px 1fr;
      gap: 16px;
      align-items: start;
    }

    .timeline-date {
      color: var(--warm);
      font-size: 14px;
      line-height: 1.5;
    }

    .timeline-card h3 {
      font-size: 20px;
      margin-bottom: 4px;
    }

    .timeline-card p {
      color: var(--muted);
      line-height: 1.6;
      font-size: 14px;
    }

    .names-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 12px;
      margin-bottom: 16px;
    }

    .name-card {
      min-height: 180px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }

    .name-number {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 34px;
      height: 34px;
      border-radius: 50%;
      background: var(--accent-soft);
      color: var(--accent);
      font-size: 13px;
      font-weight: 700;
      margin-bottom: 14px;
    }

    .arabic {
      font-family: 'IBM Plex Sans Arabic', serif;
      font-size: 34px;
      line-height: 1.3;
      margin-bottom: 8px;
    }

    .name-card h3 {
      font-size: 20px;
      margin-bottom: 6px;
    }

    .name-card p,
    .metric-footnote {
      color: var(--muted);
      line-height: 1.6;
      font-size: 14px;
    }

    .zakat-grid {
      display: grid;
      grid-template-columns: 1.2fr 1fr 1fr;
      gap: 14px;
      margin-bottom: 16px;
    }

    .big-number {
      font-size: 44px;
      letter-spacing: -0.06em;
      line-height: 0.95;
      margin-bottom: 8px;
    }

    .tag-row {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-top: 10px;
    }

    .tag {
      border-radius: 999px;
      padding: 7px 11px;
      font-size: 12px;
      border: 1px solid var(--line-strong);
      color: var(--text);
      background: rgba(255,255,255,0.04);
    }

    details {
      border-radius: 18px;
      border: 1px solid var(--line);
      background: rgba(0, 0, 0, 0.24);
      overflow: hidden;
    }

    summary {
      cursor: pointer;
      list-style: none;
      padding: 14px 16px;
      color: var(--muted);
    }

    summary::-webkit-details-marker { display: none; }

    pre {
      margin: 0;
      padding: 16px;
      overflow: auto;
      max-height: 360px;
      background: rgba(0,0,0,0.35);
      border-top: 1px solid var(--line);
      color: #d8fff0;
      font-size: 12px;
      line-height: 1.7;
    }

    .footer {
      margin-top: 18px;
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 12px;
    }

    .footer-card {
      border: 1px solid var(--line);
      border-radius: 18px;
      background: rgba(255,255,255,0.03);
      padding: 16px;
    }

    .footer-card strong {
      display: block;
      margin-bottom: 6px;
      font-size: 14px;
    }

    .footer-card p,
    .footer-card a {
      color: var(--muted);
      font-size: 14px;
      line-height: 1.6;
      text-decoration: none;
    }

    .footer-card a:hover {
      color: var(--text);
    }

    @media (max-width: 980px) {
      .tabs,
      .footer {
        grid-template-columns: repeat(3, minmax(0, 1fr));
      }

      .result-grid,
      .names-grid,
      .zakat-grid,
      .highlight-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }

    @media (max-width: 760px) {
      .hero-inner,
      .config-grid,
      .panel-header,
      .timeline-card,
      .result-grid,
      .form-grid,
      .form-grid.three,
      .names-grid,
      .zakat-grid,
      .highlight-grid,
      .footer,
      .tabs {
        grid-template-columns: 1fr;
      }

      .hero-inner {
        display: block;
      }

      .hero-logo {
        margin-bottom: 18px;
      }

      .status-bar {
        align-items: flex-start;
        flex-direction: column;
      }

      .shell {
        width: min(100% - 20px, 1100px);
        padding-top: 20px;
      }
    }
  </style>
</head>
<body>
  <div class="shell">
    <section class="hero">
      <div class="hero-inner">
        <img src="/logo.svg" alt="Islamic Toolkit API" class="hero-logo" />
        <div class="hero-copy">
          <div class="eyebrow">Halal Developer Utilities</div>
          <h1>Islamic Toolkit API</h1>
          <p>Prayer times, Qibla direction, Hijri conversion, curated Islamic holidays, the 99 Names of Allah, and a practical Zakat calculator in one Cloudflare Worker.</p>
          <div class="hero-meta">
            <span class="pill">Cloudflare Workers</span>
            <span class="pill">RapidAPI-ready auth</span>
            <span class="pill">Edge cached prayer times</span>
            <span class="pill">Curated static Islamic data</span>
          </div>
        </div>
      </div>
    </section>

    <section class="config-card">
      <div class="config-grid">
        <div>
          <label for="proxy-secret">RapidAPI Proxy Secret</label>
          <input id="proxy-secret" type="password" placeholder="Optional for local dev, required when testing the deployed worker directly" />
          <p class="note">Stored in your browser for convenience. Leave it blank under local wrangler development.</p>
        </div>
        <button type="button" class="ghost-btn" id="save-secret-btn">Save Secret</button>
        <button type="button" class="ghost-btn" id="clear-secret-btn">Clear Secret</button>
      </div>
    </section>

    <div class="tabs" role="tablist" aria-label="Toolkit tabs">
      <button class="tab-btn active" data-tab="prayer" type="button"><span>🕌</span><strong>Prayer Times</strong></button>
      <button class="tab-btn" data-tab="qibla" type="button"><span>🧭</span><strong>Qibla</strong></button>
      <button class="tab-btn" data-tab="hijri" type="button"><span>📅</span><strong>Hijri</strong></button>
      <button class="tab-btn" data-tab="holidays" type="button"><span>🎉</span><strong>Holidays</strong></button>
      <button class="tab-btn" data-tab="names" type="button"><span>📿</span><strong>99 Names</strong></button>
      <button class="tab-btn" data-tab="zakat" type="button"><span>💰</span><strong>Zakat</strong></button>
    </div>

    <section class="panel-shell">
      <section class="panel active" data-panel="prayer">
        <div class="panel-header">
          <div>
            <h2 class="panel-title">Prayer Times Engine</h2>
            <p class="panel-subtitle">Resolve local prayer times with offline timezone lookup, configurable calculation methods, madhab-aware Asr, and cache-backed edge responses.</p>
          </div>
          <div class="panel-badge">12 methods · Cache aware</div>
        </div>
        <div class="form-grid three">
          <div><label for="prayer-latitude">Latitude</label><input id="prayer-latitude" type="number" step="0.0001" placeholder="51.5074" /></div>
          <div><label for="prayer-longitude">Longitude</label><input id="prayer-longitude" type="number" step="0.0001" placeholder="-0.1278" /></div>
          <div><label for="prayer-date">Date</label><input id="prayer-date" type="date" /></div>
          <div><label for="prayer-timezone">Timezone</label><input id="prayer-timezone" type="text" placeholder="Europe/London" /></div>
          <div><label for="prayer-method">Method</label><select id="prayer-method"><option>MuslimWorldLeague</option><option>Egyptian</option><option>Karachi</option><option>UmmAlQura</option><option>Dubai</option><option>Qatar</option><option>Kuwait</option><option>MoonsightingCommittee</option><option>Singapore</option><option>Turkey</option><option>Tehran</option><option>NorthAmerica</option></select></div>
          <div><label for="prayer-madhab">Madhab</label><select id="prayer-madhab"><option>Shafi</option><option>Hanafi</option></select></div>
          <div><label for="prayer-high-latitude">High Latitude Rule</label><select id="prayer-high-latitude"><option>Recommended</option><option>MiddleOfTheNight</option><option>SeventhOfTheNight</option><option>TwilightAngle</option></select></div>
          <div><label for="prayer-nocache">Cache</label><select id="prayer-nocache"><option value="0">Use cache</option><option value="1">Force fresh fetch</option></select></div>
        </div>
        <div class="form-actions">
          <button type="button" class="ghost-btn" id="prayer-location-btn">Use My Location</button>
          <button type="button" class="btn" id="prayer-submit-btn">Get Prayer Times</button>
        </div>
        <div class="status-bar" id="prayer-status"></div>
        <div class="error-banner" id="prayer-error"></div>
        <div id="prayer-output"></div>
        <details id="prayer-raw-wrapper" style="display:none"><summary>Raw JSON</summary><pre id="prayer-raw"></pre></details>
      </section>

      <section class="panel" data-panel="qibla">
        <div class="panel-header">
          <div>
            <h2 class="panel-title">Qibla Compass</h2>
            <p class="panel-subtitle">Calculate the bearing to the Kaaba from any coordinates with a compact response that works well for apps, widgets, and travel tools.</p>
          </div>
          <div class="panel-badge">Pure math · No cache</div>
        </div>
        <div class="form-grid">
          <div><label for="qibla-latitude">Latitude</label><input id="qibla-latitude" type="number" step="0.0001" placeholder="40.7128" /></div>
          <div><label for="qibla-longitude">Longitude</label><input id="qibla-longitude" type="number" step="0.0001" placeholder="-74.0060" /></div>
        </div>
        <div class="form-actions">
          <button type="button" class="ghost-btn" id="qibla-location-btn">Use My Location</button>
          <button type="button" class="btn" id="qibla-submit-btn">Find Qibla</button>
        </div>
        <div class="status-bar" id="qibla-status"></div>
        <div class="error-banner" id="qibla-error"></div>
        <div id="qibla-output"></div>
        <details id="qibla-raw-wrapper" style="display:none"><summary>Raw JSON</summary><pre id="qibla-raw"></pre></details>
      </section>

      <section class="panel" data-panel="hijri">
        <div class="panel-header">
          <div>
            <h2 class="panel-title">Hijri Converter</h2>
            <p class="panel-subtitle">Convert between Gregorian and Hijri dates with explicit month metadata so clients can render the result without additional lookup tables.</p>
          </div>
          <div class="panel-badge">Bidirectional conversion</div>
        </div>
        <div class="form-grid">
          <div><label for="hijri-date">Date</label><input id="hijri-date" type="date" /></div>
          <div><label for="hijri-direction">Direction</label><select id="hijri-direction"><option value="toHijri">Gregorian to Hijri</option><option value="toGregorian">Hijri to Gregorian</option></select></div>
        </div>
        <div class="form-actions">
          <button type="button" class="ghost-btn" id="hijri-sample-btn">Use 1446-09-01</button>
          <button type="button" class="btn" id="hijri-submit-btn">Convert Date</button>
        </div>
        <div class="status-bar" id="hijri-status"></div>
        <div class="error-banner" id="hijri-error"></div>
        <div id="hijri-output"></div>
        <details id="hijri-raw-wrapper" style="display:none"><summary>Raw JSON</summary><pre id="hijri-raw"></pre></details>
      </section>

      <section class="panel" data-panel="holidays">
        <div class="panel-header">
          <div>
            <h2 class="panel-title">Islamic Holiday Timeline</h2>
            <p class="panel-subtitle">Query by Gregorian or Hijri year and get back a sorted holiday list with both calendar systems precomputed for your interface.</p>
          </div>
          <div class="panel-badge">Curated observances</div>
        </div>
        <div class="form-grid">
          <div><label for="holidays-year">Year</label><input id="holidays-year" type="number" min="1" max="3000" /></div>
          <div><label for="holidays-calendar">Calendar</label><select id="holidays-calendar"><option value="gregorian">Gregorian</option><option value="hijri">Hijri</option></select></div>
        </div>
        <div class="form-actions">
          <button type="button" class="btn" id="holidays-submit-btn">Load Holidays</button>
        </div>
        <div class="status-bar" id="holidays-status"></div>
        <div class="error-banner" id="holidays-error"></div>
        <div id="holidays-output"></div>
        <details id="holidays-raw-wrapper" style="display:none"><summary>Raw JSON</summary><pre id="holidays-raw"></pre></details>
      </section>

      <section class="panel" data-panel="names">
        <div class="panel-header">
          <div>
            <h2 class="panel-title">99 Names of Allah</h2>
            <p class="panel-subtitle">Load the full set or target a single name by number. The response includes Arabic script, transliteration, and a concise English meaning.</p>
          </div>
          <div class="panel-badge">Static curated dataset</div>
        </div>
        <div class="form-grid">
          <div><label for="names-number">Name Number</label><input id="names-number" type="number" min="1" max="99" placeholder="Leave blank for all 99" /></div>
        </div>
        <div class="form-actions">
          <button type="button" class="ghost-btn" id="names-random-btn">Random Name</button>
          <button type="button" class="btn" id="names-submit-btn">Get Names</button>
        </div>
        <div class="status-bar" id="names-status"></div>
        <div class="error-banner" id="names-error"></div>
        <div id="names-output"></div>
        <details id="names-raw-wrapper" style="display:none"><summary>Raw JSON</summary><pre id="names-raw"></pre></details>
      </section>

      <section class="panel" data-panel="zakat">
        <div class="panel-header">
          <div>
            <h2 class="panel-title">Zakat Calculator</h2>
            <p class="panel-subtitle">Estimate Zakat due from savings, gold, and silver values while showing both gold and silver Nisab thresholds for transparency.</p>
          </div>
          <div class="panel-badge">2.5% calculation</div>
        </div>
        <div class="form-grid three">
          <div><label for="zakat-savings">Savings</label><input id="zakat-savings" type="number" min="0" step="0.01" placeholder="10000" /></div>
          <div><label for="zakat-gold-grams">Gold Grams</label><input id="zakat-gold-grams" type="number" min="0" step="0.01" placeholder="0" /></div>
          <div><label for="zakat-silver-grams">Silver Grams</label><input id="zakat-silver-grams" type="number" min="0" step="0.01" placeholder="0" /></div>
          <div><label for="zakat-gold-price">Gold Price / Gram</label><input id="zakat-gold-price" type="number" min="0" step="0.01" placeholder="70" /></div>
          <div><label for="zakat-silver-price">Silver Price / Gram</label><input id="zakat-silver-price" type="number" min="0" step="0.01" placeholder="0.9" /></div>
        </div>
        <div class="form-actions">
          <button type="button" class="ghost-btn" id="zakat-sample-btn">Load Example</button>
          <button type="button" class="btn" id="zakat-submit-btn">Calculate Zakat</button>
        </div>
        <div class="status-bar" id="zakat-status"></div>
        <div class="error-banner" id="zakat-error"></div>
        <div id="zakat-output"></div>
        <details id="zakat-raw-wrapper" style="display:none"><summary>Raw JSON</summary><pre id="zakat-raw"></pre></details>
      </section>
    </section>

    <section class="footer">
      <article class="footer-card"><strong>RapidAPI Ready</strong><p>Every protected route accepts the RapidAPI proxy secret header injected by the gateway.</p></article>
      <article class="footer-card"><strong>Health Endpoint</strong><a href="/health">Open /health</a></article>
      <article class="footer-card"><strong>Logo Asset</strong><a href="/logo.svg">Open /logo.svg</a></article>
    </section>
  </div>

  <script>
    (function () {
      'use strict';

      var DEFAULT_SECRET = ${JSON.stringify(proxySecret)};
      var SECRET_KEY = 'islamic-toolkit-api:proxy-secret';

      var proxySecretInput = document.getElementById('proxy-secret');
      var saveSecretBtn = document.getElementById('save-secret-btn');
      var clearSecretBtn = document.getElementById('clear-secret-btn');
      var tabButtons = Array.from(document.querySelectorAll('.tab-btn'));
      var panels = Array.from(document.querySelectorAll('.panel'));

      var browserTimezone = 'UTC';
      try {
        browserTimezone = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
      } catch (_error) {}

      hydrateDefaults();
      wireTabs();
      wireSecretControls();
      wireActions();

      function hydrateDefaults() {
        var storedSecret = localStorage.getItem(SECRET_KEY) || DEFAULT_SECRET;
        proxySecretInput.value = storedSecret || '';

        var today = new Date().toISOString().slice(0, 10);
        document.getElementById('prayer-date').value = today;
        document.getElementById('prayer-timezone').value = browserTimezone;
        document.getElementById('hijri-date').value = today;
        document.getElementById('holidays-year').value = String(new Date().getFullYear());
        document.getElementById('prayer-latitude').value = '51.5074';
        document.getElementById('prayer-longitude').value = '-0.1278';
        document.getElementById('qibla-latitude').value = '40.7128';
        document.getElementById('qibla-longitude').value = '-74.0060';
        document.getElementById('zakat-savings').value = '10000';
        document.getElementById('zakat-gold-price').value = '70';
        document.getElementById('zakat-silver-price').value = '0.9';
        document.getElementById('zakat-gold-grams').value = '0';
        document.getElementById('zakat-silver-grams').value = '0';
      }

      function wireTabs() {
        tabButtons.forEach(function (button) {
          button.addEventListener('click', function () {
            var target = button.getAttribute('data-tab');
            tabButtons.forEach(function (candidate) {
              candidate.classList.toggle('active', candidate === button);
            });
            panels.forEach(function (panel) {
              panel.classList.toggle('active', panel.getAttribute('data-panel') === target);
            });
          });
        });
      }

      function wireSecretControls() {
        saveSecretBtn.addEventListener('click', function () {
          localStorage.setItem(SECRET_KEY, proxySecretInput.value.trim());
          flashStatus('prayer', 'Secret saved locally.', 'Ready');
        });

        clearSecretBtn.addEventListener('click', function () {
          localStorage.removeItem(SECRET_KEY);
          proxySecretInput.value = '';
          flashStatus('prayer', 'Saved secret cleared.', 'Ready');
        });
      }

      function wireActions() {
        document.getElementById('prayer-submit-btn').addEventListener('click', handlePrayer);
        document.getElementById('qibla-submit-btn').addEventListener('click', handleQibla);
        document.getElementById('hijri-submit-btn').addEventListener('click', handleHijri);
        document.getElementById('holidays-submit-btn').addEventListener('click', handleHolidays);
        document.getElementById('names-submit-btn').addEventListener('click', handleNames);
        document.getElementById('zakat-submit-btn').addEventListener('click', handleZakat);

        document.getElementById('names-random-btn').addEventListener('click', function () {
          document.getElementById('names-number').value = String(1 + Math.floor(Math.random() * 99));
        });

        document.getElementById('zakat-sample-btn').addEventListener('click', function () {
          document.getElementById('zakat-savings').value = '10000';
          document.getElementById('zakat-gold-grams').value = '5';
          document.getElementById('zakat-silver-grams').value = '150';
          document.getElementById('zakat-gold-price').value = '70';
          document.getElementById('zakat-silver-price').value = '0.9';
        });

        document.getElementById('hijri-sample-btn').addEventListener('click', function () {
          document.getElementById('hijri-direction').value = 'toGregorian';
          document.getElementById('hijri-date').value = '1446-09-01';
        });

        document.getElementById('prayer-location-btn').addEventListener('click', function () {
          useCurrentLocation('prayer-latitude', 'prayer-longitude');
        });

        document.getElementById('qibla-location-btn').addEventListener('click', function () {
          useCurrentLocation('qibla-latitude', 'qibla-longitude');
        });
      }

      function useCurrentLocation(latitudeId, longitudeId) {
        if (!navigator.geolocation) {
          alert('Geolocation is not available in this browser.');
          return;
        }

        navigator.geolocation.getCurrentPosition(
          function (position) {
            document.getElementById(latitudeId).value = position.coords.latitude.toFixed(4);
            document.getElementById(longitudeId).value = position.coords.longitude.toFixed(4);
          },
          function () {
            alert('Unable to access your location.');
          },
          { enableHighAccuracy: true, timeout: 10000 }
        );
      }

      function getSecret() {
        return proxySecretInput.value.trim();
      }

      function flashStatus(prefix, left, right) {
        var status = document.getElementById(prefix + '-status');
        status.classList.add('show');
        status.innerHTML = '<span>' + escapeHtml(left) + '</span><span>' + escapeHtml(right) + '</span>';
      }

      function setBusy(prefix, isBusy, label) {
        var button = document.getElementById(prefix + '-submit-btn');
        if (!button) return;
        button.disabled = isBusy;
        if (isBusy) {
          button.dataset.originalText = button.textContent;
          button.textContent = label;
        } else if (button.dataset.originalText) {
          button.textContent = button.dataset.originalText;
        }
      }

      function clearResult(prefix) {
        document.getElementById(prefix + '-error').classList.remove('show');
        document.getElementById(prefix + '-error').textContent = '';
        document.getElementById(prefix + '-output').innerHTML = '';
        var rawWrapper = document.getElementById(prefix + '-raw-wrapper');
        rawWrapper.style.display = 'none';
        document.getElementById(prefix + '-raw').textContent = '';
      }

      function showError(prefix, message) {
        var error = document.getElementById(prefix + '-error');
        error.textContent = message;
        error.classList.add('show');
      }

      function showRaw(prefix, payload) {
        document.getElementById(prefix + '-raw').textContent = JSON.stringify(payload, null, 2);
        document.getElementById(prefix + '-raw-wrapper').style.display = 'block';
      }

      async function apiGet(path, params) {
        var query = new URLSearchParams();
        Object.keys(params).forEach(function (key) {
          var value = params[key];
          if (value !== undefined && value !== null && String(value).trim().length > 0) {
            query.set(key, String(value));
          }
        });

        var headers = {};
        var secret = getSecret();
        if (secret) {
          headers['X-RapidAPI-Proxy-Secret'] = secret;
        }

        var start = performance.now();
        var response = await fetch(path + '?' + query.toString(), { headers: headers });
        var duration = Math.round(performance.now() - start);
        var payload = await response.json();
        return { response: response, payload: payload, duration: duration };
      }

      function updateStatus(prefix, result) {
        var status = document.getElementById(prefix + '-status');
        status.classList.add('show');
        var cache = result.response.headers.get('X-Cache');
        var right = 'HTTP ' + result.response.status + ' · ' + result.duration + 'ms';
        if (cache) {
          right += ' · X-Cache ' + cache;
        }
        status.innerHTML = '<span>Response received</span><span>' + escapeHtml(right) + '</span>';
      }

      async function handlePrayer() {
        var prefix = 'prayer';
        clearResult(prefix);
        setBusy(prefix, true, 'Calculating...');
        try {
          var result = await apiGet('/prayer-times', {
            latitude: document.getElementById('prayer-latitude').value,
            longitude: document.getElementById('prayer-longitude').value,
            date: document.getElementById('prayer-date').value,
            timezone: document.getElementById('prayer-timezone').value,
            method: document.getElementById('prayer-method').value,
            madhab: document.getElementById('prayer-madhab').value,
            highLatitudeRule: document.getElementById('prayer-high-latitude').value,
            nocache: document.getElementById('prayer-nocache').value
          });
          updateStatus(prefix, result);
          showRaw(prefix, result.payload);
          if (!result.response.ok) {
            showError(prefix, result.payload.message || 'Prayer-times request failed.');
            return;
          }

          var timings = result.payload.timings;
          var html = '';
          html += '<div class="highlight-grid">';
          html += highlightCard('Next Prayer', result.payload.next_prayer ? result.payload.next_prayer.name + ' · ' + result.payload.next_prayer.time.formatted : 'Unavailable', 'Timezone: ' + result.payload.coordinates.timezone);
          html += highlightCard('Current Prayer', result.payload.current_prayer || 'Outside today range', 'Method: ' + result.payload.settings.method + ' · ' + result.payload.settings.madhab);
          html += '</div>';
          html += '<div class="result-grid">';
          html += timeCard('Fajr', timings.fajr.formatted, timings.fajr.iso);
          html += timeCard('Sunrise', timings.sunrise.formatted, timings.sunrise.iso);
          html += timeCard('Dhuhr', timings.dhuhr.formatted, timings.dhuhr.iso);
          html += timeCard('Asr', timings.asr.formatted, timings.asr.iso);
          html += timeCard('Maghrib', timings.maghrib.formatted, timings.maghrib.iso);
          html += timeCard('Isha', timings.isha.formatted, timings.isha.iso);
          html += '</div>';
          html += '<div class="highlight-grid">';
          html += highlightCard('Middle of the Night', result.payload.sunnah.middle_of_the_night.formatted, result.payload.sunnah.middle_of_the_night.iso);
          html += highlightCard('Last Third of the Night', result.payload.sunnah.last_third_of_the_night.formatted, result.payload.sunnah.last_third_of_the_night.iso);
          html += '</div>';
          html += '<div class="tag-row">';
          html += tag('Gregorian ' + result.payload.date.gregorian.iso);
          html += tag('Hijri ' + result.payload.date.hijri.iso);
          html += tag('High Latitude ' + result.payload.settings.high_latitude_rule);
          html += tag('Timezone source ' + result.payload.coordinates.timezone_source);
          html += '</div>';
          document.getElementById(prefix + '-output').innerHTML = html;
        } catch (_error) {
          showError(prefix, 'Network error while retrieving prayer times.');
        } finally {
          setBusy(prefix, false, 'Get Prayer Times');
        }
      }

      async function handleQibla() {
        var prefix = 'qibla';
        clearResult(prefix);
        setBusy(prefix, true, 'Finding...');
        try {
          var result = await apiGet('/qibla', {
            latitude: document.getElementById('qibla-latitude').value,
            longitude: document.getElementById('qibla-longitude').value
          });
          updateStatus(prefix, result);
          showRaw(prefix, result.payload);
          if (!result.response.ok) {
            showError(prefix, result.payload.message || 'Qibla request failed.');
            return;
          }

          var html = '';
          html += '<div class="highlight-grid">';
          html += '<article class="highlight-card"><small class="metric-label">Direction</small><div class="big-number">' + escapeHtml(String(result.payload.direction)) + '<span style="font-size:22px">°</span></div><p class="metric-footnote">Bearing from true north toward the Kaaba.</p></article>';
          html += '<article class="highlight-card"><small class="metric-label">Compass</small><div class="big-number">' + escapeHtml(result.payload.compass) + '</div><p class="metric-footnote">Useful for compass-style mobile indicators.</p></article>';
          html += '</div>';
          html += '<div class="tag-row">';
          html += tag('Latitude ' + result.payload.coordinates.latitude);
          html += tag('Longitude ' + result.payload.coordinates.longitude);
          html += '</div>';
          document.getElementById(prefix + '-output').innerHTML = html;
        } catch (_error) {
          showError(prefix, 'Network error while calculating the Qibla direction.');
        } finally {
          setBusy(prefix, false, 'Find Qibla');
        }
      }

      async function handleHijri() {
        var prefix = 'hijri';
        clearResult(prefix);
        setBusy(prefix, true, 'Converting...');
        try {
          var result = await apiGet('/hijri', {
            date: document.getElementById('hijri-date').value,
            direction: document.getElementById('hijri-direction').value
          });
          updateStatus(prefix, result);
          showRaw(prefix, result.payload);
          if (!result.response.ok) {
            showError(prefix, result.payload.message || 'Hijri conversion failed.');
            return;
          }

          var input = result.payload.input;
          var output = result.payload.output;
          var inputMeta = input.month_name_ar ? input.month_name_en + ' · ' + input.month_name_ar : input.month_name_en + ' · ' + input.weekday_en;
          var outputMeta = output.month_name_ar ? output.month_name_en + ' · ' + output.month_name_ar : output.month_name_en + ' · ' + output.weekday_en;
          var html = '<div class="highlight-grid">';
          html += highlightCard('Input', input.iso, inputMeta);
          html += highlightCard('Output', output.iso, outputMeta);
          html += '</div>';
          html += '<div class="tag-row">' + tag('Direction ' + result.payload.direction) + '</div>';
          document.getElementById(prefix + '-output').innerHTML = html;
        } catch (_error) {
          showError(prefix, 'Network error while converting the date.');
        } finally {
          setBusy(prefix, false, 'Convert Date');
        }
      }

      async function handleHolidays() {
        var prefix = 'holidays';
        clearResult(prefix);
        setBusy(prefix, true, 'Loading...');
        try {
          var result = await apiGet('/holidays', {
            year: document.getElementById('holidays-year').value,
            calendar: document.getElementById('holidays-calendar').value
          });
          updateStatus(prefix, result);
          showRaw(prefix, result.payload);
          if (!result.response.ok) {
            showError(prefix, result.payload.message || 'Holiday lookup failed.');
            return;
          }

          var html = '<div class="timeline">';
          result.payload.holidays.forEach(function (holiday) {
            html += '<article class="timeline-card">';
            html += '<div class="timeline-date">' + escapeHtml(holiday.gregorian.iso) + '<br />' + escapeHtml(holiday.hijri.iso) + '</div>';
            html += '<div><h3>' + escapeHtml(holiday.name_en) + '</h3><p><span class="arabic" style="font-size:20px;display:block;margin-bottom:4px">' + escapeHtml(holiday.name_ar) + '</span>' + escapeHtml(holiday.description) + '</p><div class="tag-row">' + tag(holiday.category) + tag(holiday.gregorian.month_name_en) + '</div></div>';
            html += '</article>';
          });
          html += '</div>';
          document.getElementById(prefix + '-output').innerHTML = html;
        } catch (_error) {
          showError(prefix, 'Network error while loading Islamic holidays.');
        } finally {
          setBusy(prefix, false, 'Load Holidays');
        }
      }

      async function handleNames() {
        var prefix = 'names';
        clearResult(prefix);
        setBusy(prefix, true, 'Loading...');
        try {
          var params = {};
          var number = document.getElementById('names-number').value;
          if (number) params.number = number;
          var result = await apiGet('/names', params);
          updateStatus(prefix, result);
          showRaw(prefix, result.payload);
          if (!result.response.ok) {
            showError(prefix, result.payload.message || 'Names lookup failed.');
            return;
          }

          var html = '<div class="tag-row">' + tag(result.payload.count + ' result' + (result.payload.count === 1 ? '' : 's')) + '</div>';
          html += '<div class="names-grid">';
          result.payload.items.forEach(function (item) {
            html += '<article class="name-card">';
            html += '<div><span class="name-number">' + escapeHtml(String(item.number)) + '</span><div class="arabic">' + escapeHtml(item.arabic) + '</div><h3>' + escapeHtml(item.transliteration) + '</h3></div>';
            html += '<p>' + escapeHtml(item.meaning_en) + '</p>';
            html += '</article>';
          });
          html += '</div>';
          document.getElementById(prefix + '-output').innerHTML = html;
        } catch (_error) {
          showError(prefix, 'Network error while loading the Names of Allah.');
        } finally {
          setBusy(prefix, false, 'Get Names');
        }
      }

      async function handleZakat() {
        var prefix = 'zakat';
        clearResult(prefix);
        setBusy(prefix, true, 'Calculating...');
        try {
          var result = await apiGet('/zakat', {
            savings: document.getElementById('zakat-savings').value,
            gold_grams: document.getElementById('zakat-gold-grams').value,
            silver_grams: document.getElementById('zakat-silver-grams').value,
            gold_price_per_gram: document.getElementById('zakat-gold-price').value,
            silver_price_per_gram: document.getElementById('zakat-silver-price').value
          });
          updateStatus(prefix, result);
          showRaw(prefix, result.payload);
          if (!result.response.ok) {
            showError(prefix, result.payload.message || 'Zakat calculation failed.');
            return;
          }

          var html = '<div class="zakat-grid">';
          html += '<article class="highlight-card"><small class="metric-label">Zakat Due</small><div class="big-number">' + money(result.payload.zakat_due) + '</div><p class="metric-footnote">Applied rate: ' + escapeHtml(String(result.payload.zakat_rate * 100)) + '%</p></article>';
          html += '<article class="result-card"><small class="metric-label">Total Wealth</small><div class="metric-value">' + money(result.payload.total_wealth) + '</div><div class="sub-value">Savings + gold + silver</div></article>';
          html += '<article class="result-card"><small class="metric-label">Status</small><div class="metric-value">' + escapeHtml(result.payload.is_obligatory ? 'Obligatory' : 'Below Nisab') + '</div><div class="sub-value">Preferred threshold ' + money(result.payload.nisab.preferred_threshold) + '</div></article>';
          html += '</div>';
          html += '<div class="highlight-grid">';
          html += highlightCard('Gold Standard', money(result.payload.nisab.gold_standard), result.payload.standards.gold ? 'Threshold reached' : 'Threshold not reached');
          html += highlightCard('Silver Standard', money(result.payload.nisab.silver_standard), result.payload.standards.silver ? 'Threshold reached' : 'Threshold not reached');
          html += '</div>';
          html += '<div class="tag-row">';
          html += tag('Savings ' + money(result.payload.assets.savings));
          html += tag('Gold value ' + money(result.payload.assets.gold_value));
          html += tag('Silver value ' + money(result.payload.assets.silver_value));
          html += '</div>';
          document.getElementById(prefix + '-output').innerHTML = html;
        } catch (_error) {
          showError(prefix, 'Network error while calculating Zakat.');
        } finally {
          setBusy(prefix, false, 'Calculate Zakat');
        }
      }

      function timeCard(label, value, sub) {
        return '<article class="result-card"><small>' + escapeHtml(label) + '</small><strong>' + escapeHtml(value) + '</strong><div class="sub-value">' + escapeHtml(sub) + '</div></article>';
      }

      function highlightCard(label, value, footnote) {
        return '<article class="highlight-card"><small class="metric-label">' + escapeHtml(label) + '</small><div class="metric-value">' + escapeHtml(value) + '</div><p class="metric-footnote">' + escapeHtml(footnote) + '</p></article>';
      }

      function tag(text) {
        return '<span class="tag">' + escapeHtml(text) + '</span>';
      }

      function money(value) {
        var amount = Number(value || 0);
        return '$' + amount.toFixed(2);
      }

      function escapeHtml(value) {
        return String(value)
          .replace(/&/g, '&amp;')
          .replace(/</g, '&lt;')
          .replace(/>/g, '&gt;')
          .replace(/"/g, '&quot;')
          .replace(/'/g, '&#39;');
      }
    })();
  </script>
</body>
</html>`;
}
