/**
 * Renders the public playground.
 *
 * The proxy secret is never inlined here: `/` is a public route, so any value
 * embedded in this HTML would be readable by anyone. Users paste the secret
 * into the form, where it is kept in localStorage only.
 */
export function buildUI(): string {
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

    /* ── Language toggle ───────────────────────────────────────────── */
    .lang-toggle-wrap {
      position: absolute;
      top: 20px;
      right: 20px;
      z-index: 10;
    }

    .lang-btn {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 8px 18px;
      border-radius: 999px;
      border: 1px solid var(--line-strong);
      background: rgba(255,255,255,0.05);
      color: var(--text);
      cursor: pointer;
      font-size: 14px;
      font-weight: 600;
      font-family: inherit;
      transition: background 0.18s ease, border-color 0.18s ease, transform 0.15s ease;
    }

    .lang-btn:hover {
      background: rgba(255,255,255,0.1);
      border-color: var(--accent);
      transform: translateY(-1px);
    }

    /* ── RTL global adjustments ────────────────────────────────────── */
    html[dir="rtl"] body {
      font-family: 'IBM Plex Sans Arabic', 'Space Grotesk', system-ui, sans-serif;
    }

    html[dir="rtl"] .eyebrow::before {
      background: linear-gradient(270deg, transparent, var(--warm));
    }

    html[dir="rtl"] .lang-toggle-wrap {
      right: auto;
      left: 20px;
    }

    html[dir="rtl"] .hero-inner,
    html[dir="rtl"] .config-grid,
    html[dir="rtl"] .panel-header,
    html[dir="rtl"] .tabs,
    html[dir="rtl"] .form-actions,
    html[dir="rtl"] .hero-meta,
    html[dir="rtl"] .tag-row,
    html[dir="rtl"] .status-bar,
    html[dir="rtl"] .timeline-card,
    html[dir="rtl"] .footer {
      direction: rtl;
    }

    html[dir="rtl"] label,
    html[dir="rtl"] .panel-subtitle,
    html[dir="rtl"] .note,
    html[dir="rtl"] .metric-footnote,
    html[dir="rtl"] .metric-label,
    html[dir="rtl"] .result-card small,
    html[dir="rtl"] .footer-card p,
    html[dir="rtl"] .footer-card strong,
    html[dir="rtl"] summary,
    html[dir="rtl"] p {
      text-align: right;
    }

    html[dir="rtl"] h1,
    html[dir="rtl"] h2,
    html[dir="rtl"] h3 {
      text-align: right;
    }

    html[dir="rtl"] .result-grid,
    html[dir="rtl"] .highlight-grid,
    html[dir="rtl"] .names-grid,
    html[dir="rtl"] .zakat-grid,
    html[dir="rtl"] .form-grid {
      direction: rtl;
    }

    html[dir="rtl"] .name-card p,
    html[dir="rtl"] .timeline-card p {
      text-align: right;
    }

    html[dir="rtl"] pre {
      direction: ltr;
      text-align: left;
    }
  </style>
</head>
<body>
  <div class="shell">
    <section class="hero">
      <div class="lang-toggle-wrap">
        <button type="button" class="lang-btn" id="lang-btn" data-i18n="langLabel">العربية</button>
      </div>
      <div class="hero-inner">
        <img src="/logo.svg" alt="Islamic Toolkit API" class="hero-logo" />
        <div class="hero-copy">
          <div class="eyebrow" data-i18n="eyebrow">Halal Developer Utilities</div>
          <h1>Islamic Toolkit API</h1>
          <p data-i18n="heroDesc">Prayer times, Qibla direction, Hijri conversion, curated Islamic holidays, the 99 Names of Allah, and a practical Zakat calculator in one Cloudflare Worker.</p>
          <div class="hero-meta">
            <span class="pill" data-i18n="pill1">Cloudflare Workers</span>
            <span class="pill" data-i18n="pill2">RapidAPI-ready auth</span>
            <span class="pill" data-i18n="pill3">Edge cached prayer times</span>
            <span class="pill" data-i18n="pill4">Curated static Islamic data</span>
          </div>
        </div>
      </div>
    </section>

    <section class="config-card">
      <div class="config-grid">
        <div>
          <label for="proxy-secret" data-i18n="secretLabel">RapidAPI Proxy Secret</label>
          <input id="proxy-secret" type="password" placeholder="Your RapidAPI proxy secret" />
          <p class="note" data-i18n="secretNote">Stored in your browser. Required to authenticate requests through the RapidAPI gateway.</p>
        </div>
        <button type="button" class="ghost-btn" id="save-secret-btn" data-i18n="saveSecret">Save Secret</button>
        <button type="button" class="ghost-btn" id="clear-secret-btn" data-i18n="clearSecret">Clear Secret</button>
      </div>
    </section>

    <div class="tabs" role="tablist" aria-label="Toolkit tabs">
      <button class="tab-btn active" data-tab="prayer" type="button"><span>🕌</span><strong data-i18n="tabPrayer">Prayer Times</strong></button>
      <button class="tab-btn" data-tab="qibla" type="button"><span>🧭</span><strong data-i18n="tabQibla">Qibla</strong></button>
      <button class="tab-btn" data-tab="hijri" type="button"><span>📅</span><strong data-i18n="tabHijri">Hijri</strong></button>
      <button class="tab-btn" data-tab="holidays" type="button"><span>🎉</span><strong data-i18n="tabHolidays">Holidays</strong></button>
      <button class="tab-btn" data-tab="names" type="button"><span>📿</span><strong data-i18n="tabNames">99 Names</strong></button>
      <button class="tab-btn" data-tab="zakat" type="button"><span>💰</span><strong data-i18n="tabZakat">Zakat</strong></button>
    </div>

    <section class="panel-shell">
      <section class="panel active" data-panel="prayer">
        <div class="panel-header">
          <div>
            <h2 class="panel-title" data-i18n="prayerTitle">Prayer Times Engine</h2>
            <p class="panel-subtitle" data-i18n="prayerSubtitle">Retrieve accurate prayer times with offline timezone lookup, configurable calculation methods, madhab-aware Asr, and cache-backed edge responses.</p>
          </div>
          <div class="panel-badge" data-i18n="prayerBadge">12 methods · Cache aware</div>
        </div>
        <div class="form-grid three">
          <div><label for="prayer-latitude" data-i18n="latLabel">Latitude</label><input id="prayer-latitude" type="number" step="0.0001" placeholder="51.5074" /></div>
          <div><label for="prayer-longitude" data-i18n="lonLabel">Longitude</label><input id="prayer-longitude" type="number" step="0.0001" placeholder="-0.1278" /></div>
          <div><label for="prayer-date" data-i18n="dateLabel">Date</label><input id="prayer-date" type="date" /></div>
          <div><label for="prayer-timezone" data-i18n="tzLabel">Timezone</label><input id="prayer-timezone" type="text" placeholder="Europe/London" /></div>
          <div><label for="prayer-method" data-i18n="methodLabel">Method</label><select id="prayer-method"><option>MuslimWorldLeague</option><option>Egyptian</option><option>Karachi</option><option>UmmAlQura</option><option>Dubai</option><option>Qatar</option><option>Kuwait</option><option>MoonsightingCommittee</option><option>Singapore</option><option>Turkey</option><option>Tehran</option><option>NorthAmerica</option></select></div>
          <div><label for="prayer-madhab" data-i18n="madhabLabel">Madhab</label><select id="prayer-madhab"><option>Shafi</option><option>Hanafi</option></select></div>
          <div><label for="prayer-high-latitude" data-i18n="hiLatLabel">High Latitude Rule</label><select id="prayer-high-latitude"><option>Recommended</option><option>MiddleOfTheNight</option><option>SeventhOfTheNight</option><option>TwilightAngle</option></select></div>
          <div><label for="prayer-nocache" data-i18n="cacheLabel">Cache</label><select id="prayer-nocache"><option value="0">Use cache</option><option value="1">Force fresh fetch</option></select></div>
        </div>
        <div class="form-actions">
          <button type="button" class="ghost-btn" id="prayer-location-btn" data-i18n="useMyLocation">Use My Location</button>
          <button type="button" class="btn" id="prayer-submit-btn" data-i18n="getPrayerTimes">Get Prayer Times</button>
        </div>
        <div class="status-bar" id="prayer-status"></div>
        <div class="error-banner" id="prayer-error"></div>
        <div id="prayer-output"></div>
        <details id="prayer-raw-wrapper" style="display:none"><summary data-i18n="rawJson">Raw JSON</summary><pre id="prayer-raw"></pre></details>
      </section>

      <section class="panel" data-panel="qibla">
        <div class="panel-header">
          <div>
            <h2 class="panel-title" data-i18n="qiblaTitle">Qibla Compass</h2>
            <p class="panel-subtitle" data-i18n="qiblaSubtitle">Calculate the bearing to the Kaaba from any coordinates with a compact response that works well for apps, widgets, and travel tools.</p>
          </div>
          <div class="panel-badge" data-i18n="qiblaBadge">Pure math · No cache</div>
        </div>
        <div class="form-grid">
          <div><label for="qibla-latitude" data-i18n="latLabel">Latitude</label><input id="qibla-latitude" type="number" step="0.0001" placeholder="40.7128" /></div>
          <div><label for="qibla-longitude" data-i18n="lonLabel">Longitude</label><input id="qibla-longitude" type="number" step="0.0001" placeholder="-74.0060" /></div>
        </div>
        <div class="form-actions">
          <button type="button" class="ghost-btn" id="qibla-location-btn" data-i18n="useMyLocation">Use My Location</button>
          <button type="button" class="btn" id="qibla-submit-btn" data-i18n="findQibla">Find Qibla</button>
        </div>
        <div class="status-bar" id="qibla-status"></div>
        <div class="error-banner" id="qibla-error"></div>
        <div id="qibla-output"></div>
        <details id="qibla-raw-wrapper" style="display:none"><summary data-i18n="rawJson">Raw JSON</summary><pre id="qibla-raw"></pre></details>
      </section>

      <section class="panel" data-panel="hijri">
        <div class="panel-header">
          <div>
            <h2 class="panel-title" data-i18n="hijriTitle">Hijri Converter</h2>
            <p class="panel-subtitle" data-i18n="hijriSubtitle">Convert between Gregorian and Hijri dates with explicit month metadata so clients can render the result without additional lookup tables.</p>
          </div>
          <div class="panel-badge" data-i18n="hijriBadge">Bidirectional conversion</div>
        </div>
        <div class="form-grid">
          <div><label for="hijri-date" data-i18n="dateLabel">Date</label><input id="hijri-date" type="date" /></div>
          <div><label for="hijri-direction" data-i18n="directionLabel">Direction</label><select id="hijri-direction"><option value="toHijri" data-i18n="hijriToHijri">Gregorian to Hijri</option><option value="toGregorian" data-i18n="hijriToGregorian">Hijri to Gregorian</option></select></div>
          <div><label for="hijri-calendar" data-i18n="hijriCalendarLabel">Hijri calendar</label><select id="hijri-calendar"><option value="umm-al-qura">Umm al-Qura — Saudi Arabia</option><option value="algeria">Algeria — الجزائر</option><option value="egypt">Egypt — مصر</option><option value="morocco">Morocco — المغرب</option><option value="tunisia">Tunisia — تونس</option></select></div>
        </div>
        <div class="form-actions">
          <button type="button" class="ghost-btn" id="hijri-sample-btn" data-i18n="useSampleDate">Use 1446-09-01</button>
          <button type="button" class="btn" id="hijri-submit-btn" data-i18n="convertDate">Convert Date</button>
        </div>
        <div class="status-bar" id="hijri-status"></div>
        <div class="error-banner" id="hijri-error"></div>
        <div id="hijri-output"></div>
        <details id="hijri-raw-wrapper" style="display:none"><summary data-i18n="rawJson">Raw JSON</summary><pre id="hijri-raw"></pre></details>
      </section>

      <section class="panel" data-panel="holidays">
        <div class="panel-header">
          <div>
            <h2 class="panel-title" data-i18n="holidaysTitle">Islamic Holiday Timeline</h2>
            <p class="panel-subtitle" data-i18n="holidaysSubtitle">Query by Gregorian or Hijri year and get back a sorted holiday list with both calendar systems precomputed for your interface.</p>
          </div>
          <div class="panel-badge" data-i18n="holidaysBadge">Curated observances</div>
        </div>
        <div class="form-grid">
          <div><label for="holidays-year" data-i18n="yearLabel">Year</label><input id="holidays-year" type="number" min="1" max="3000" /></div>
          <div><label for="holidays-calendar" data-i18n="calendarLabel">Calendar</label><select id="holidays-calendar"><option value="gregorian" data-i18n="calGregorian">Gregorian</option><option value="hijri" data-i18n="calHijri">Hijri</option></select></div>
          <div><label for="holidays-country" data-i18n="countryLabel">Country</label><select id="holidays-country"><option value="" data-i18n="globalCalendar">Global (Umm al-Qura)</option><option value="DZ">Algeria — الجزائر</option><option value="EG">Egypt — مصر</option><option value="MA">Morocco — المغرب</option><option value="TN">Tunisia — تونس</option><option value="SA">Saudi Arabia — السعودية</option></select></div>
        </div>
        <div class="form-actions">
          <button type="button" class="btn" id="holidays-submit-btn" data-i18n="loadHolidays">Load Holidays</button>
        </div>
        <div class="status-bar" id="holidays-status"></div>
        <div class="error-banner" id="holidays-error"></div>
        <div id="holidays-output"></div>
        <details id="holidays-raw-wrapper" style="display:none"><summary data-i18n="rawJson">Raw JSON</summary><pre id="holidays-raw"></pre></details>
      </section>

      <section class="panel" data-panel="names">
        <div class="panel-header">
          <div>
            <h2 class="panel-title" data-i18n="namesTitle">99 Names of Allah</h2>
            <p class="panel-subtitle" data-i18n="namesSubtitle">Load the full set or target a single name by number. The response includes Arabic script, transliteration, and a concise English meaning.</p>
          </div>
          <div class="panel-badge" data-i18n="namesBadge">Static curated dataset</div>
        </div>
        <div class="form-grid">
          <div><label for="names-number" data-i18n="nameNumberLabel">Name Number</label><input id="names-number" type="number" min="1" max="99" data-i18n-placeholder="nameNumberPlaceholder" placeholder="Leave blank for all 99" /></div>
        </div>
        <div class="form-actions">
          <button type="button" class="ghost-btn" id="names-random-btn" data-i18n="randomName">Random Name</button>
          <button type="button" class="btn" id="names-submit-btn" data-i18n="getNames">Get Names</button>
        </div>
        <div class="status-bar" id="names-status"></div>
        <div class="error-banner" id="names-error"></div>
        <div id="names-output"></div>
        <details id="names-raw-wrapper" style="display:none"><summary data-i18n="rawJson">Raw JSON</summary><pre id="names-raw"></pre></details>
      </section>

      <section class="panel" data-panel="zakat">
        <div class="panel-header">
          <div>
            <h2 class="panel-title" data-i18n="zakatTitle">Zakat Calculator</h2>
            <p class="panel-subtitle" data-i18n="zakatSubtitle">Estimate Zakat due from savings, gold, and silver values while showing both gold and silver Nisab thresholds for transparency.</p>
          </div>
          <div class="panel-badge" data-i18n="zakatBadge">2.5% calculation</div>
        </div>
        <div class="form-grid three">
          <div><label for="zakat-savings" data-i18n="savingsLabel">Savings</label><input id="zakat-savings" type="number" min="0" step="0.01" placeholder="10000" /></div>
          <div><label for="zakat-gold-grams" data-i18n="goldGramsLabel">Gold Grams</label><input id="zakat-gold-grams" type="number" min="0" step="0.01" placeholder="0" /></div>
          <div><label for="zakat-silver-grams" data-i18n="silverGramsLabel">Silver Grams</label><input id="zakat-silver-grams" type="number" min="0" step="0.01" placeholder="0" /></div>
          <div><label for="zakat-gold-price" data-i18n="goldPriceLabel">Gold Price / Gram</label><input id="zakat-gold-price" type="number" min="0" step="0.01" placeholder="70" /></div>
          <div><label for="zakat-silver-price" data-i18n="silverPriceLabel">Silver Price / Gram</label><input id="zakat-silver-price" type="number" min="0" step="0.01" placeholder="0.9" /></div>
        </div>
        <div class="form-actions">
          <button type="button" class="ghost-btn" id="zakat-sample-btn" data-i18n="loadExample">Load Example</button>
          <button type="button" class="btn" id="zakat-submit-btn" data-i18n="calculateZakat">Calculate Zakat</button>
        </div>
        <div class="status-bar" id="zakat-status"></div>
        <div class="error-banner" id="zakat-error"></div>
        <div id="zakat-output"></div>
        <details id="zakat-raw-wrapper" style="display:none"><summary data-i18n="rawJson">Raw JSON</summary><pre id="zakat-raw"></pre></details>
      </section>
    </section>

    <section class="footer">
      <article class="footer-card"><strong data-i18n="footer1Title">RapidAPI Ready</strong><p data-i18n="footer1Desc">Every protected route accepts the RapidAPI proxy secret header injected by the gateway.</p></article>
      <article class="footer-card"><strong data-i18n="footer2Title">Health Endpoint</strong><a href="/health" data-i18n="openHealth">Open /health</a></article>
      <article class="footer-card"><strong data-i18n="footer3Title">Logo Asset</strong><a href="/logo.svg" data-i18n="openLogo">Open /logo.svg</a></article>
    </section>
  </div>

  <script>
    (function () {
      'use strict';

      /* ── Translations ─────────────────────────────────────────────── */
      var LANG = 'en';
      var LANG_KEY = 'islamic-toolkit-api:lang';

      var TRANSLATIONS = {
        en: {
          eyebrow: 'Halal Developer Utilities',
          heroDesc: 'Prayer times, Qibla direction, Hijri conversion, curated Islamic holidays, the 99 Names of Allah, and a practical Zakat calculator in one Cloudflare Worker.',
          pill1: 'Cloudflare Workers', pill2: 'RapidAPI-ready auth', pill3: 'Edge cached prayer times', pill4: 'Curated static Islamic data',
          secretLabel: 'RapidAPI Proxy Secret',
          secretNote: 'Stored in your browser. Required to authenticate requests through the RapidAPI gateway.',
          saveSecret: 'Save Secret', clearSecret: 'Clear Secret',
          tabPrayer: 'Prayer Times', tabQibla: 'Qibla', tabHijri: 'Hijri', tabHolidays: 'Holidays', tabNames: '99 Names', tabZakat: 'Zakat',
          prayerTitle: 'Prayer Times Engine',
          prayerSubtitle: 'Retrieve accurate prayer times with offline timezone lookup, configurable calculation methods, madhab-aware Asr, and cache-backed edge responses.',
          prayerBadge: '12 methods · Cache aware',
          latLabel: 'Latitude', lonLabel: 'Longitude', dateLabel: 'Date', tzLabel: 'Timezone',
          methodLabel: 'Method', madhabLabel: 'Madhab', hiLatLabel: 'High Latitude Rule', cacheLabel: 'Cache',
          cacheUse: 'Use cache', cacheFresh: 'Force fresh fetch',
          useMyLocation: 'Use My Location', getPrayerTimes: 'Get Prayer Times',
          qiblaTitle: 'Qibla Compass',
          qiblaSubtitle: 'Calculate the bearing to the Kaaba from any coordinates with a compact response that works well for apps, widgets, and travel tools.',
          qiblaBadge: 'Pure math · No cache', findQibla: 'Find Qibla',
          hijriTitle: 'Hijri Converter',
          hijriSubtitle: 'Convert between Gregorian and Hijri dates with explicit month metadata so clients can render the result without additional lookup tables.',
          hijriBadge: 'Bidirectional conversion',
          directionLabel: 'Direction', hijriToHijri: 'Gregorian to Hijri', hijriToGregorian: 'Hijri to Gregorian',
          hijriCalendarLabel: 'Hijri calendar', countryLabel: 'Country', globalCalendar: 'Global (Umm al-Qura)', monthProvenance: 'Month source',
          useSampleDate: 'Use 1446-09-01', convertDate: 'Convert Date',
          holidaysTitle: 'Islamic Holiday Timeline',
          holidaysSubtitle: 'Query by Gregorian or Hijri year and get back a sorted holiday list with both calendar systems precomputed for your interface.',
          holidaysBadge: 'Curated observances',
          yearLabel: 'Year', calendarLabel: 'Calendar', calGregorian: 'Gregorian', calHijri: 'Hijri',
          loadHolidays: 'Load Holidays',
          namesTitle: '99 Names of Allah',
          namesSubtitle: 'Load the full set or target a single name by number. The response includes Arabic script, transliteration, and a concise English meaning.',
          namesBadge: 'Static curated dataset',
          nameNumberLabel: 'Name Number', nameNumberPlaceholder: 'Leave blank for all 99',
          randomName: 'Random Name', getNames: 'Get Names',
          zakatTitle: 'Zakat Calculator',
          zakatSubtitle: 'Estimate Zakat due from savings, gold, and silver values while showing both gold and silver Nisab thresholds for transparency.',
          zakatBadge: '2.5% calculation',
          savingsLabel: 'Savings', goldGramsLabel: 'Gold Grams', silverGramsLabel: 'Silver Grams',
          goldPriceLabel: 'Gold Price / Gram', silverPriceLabel: 'Silver Price / Gram',
          loadExample: 'Load Example', calculateZakat: 'Calculate Zakat',
          footer1Title: 'RapidAPI Ready',
          footer1Desc: 'Every protected route accepts the RapidAPI proxy secret header injected by the gateway.',
          footer2Title: 'Health Endpoint', footer3Title: 'Logo Asset',
          openHealth: 'Open /health', openLogo: 'Open /logo.svg',
          rawJson: 'Raw JSON',
          /* Dynamic result labels */
          nextPrayer: 'Next Prayer', currentPrayer: 'Current Prayer',
          unavailable: 'Unavailable', outsideRange: 'Outside today range',
          fajr: 'Fajr', sunrise: 'Sunrise', dhuhr: 'Dhuhr', asr: 'Asr', maghrib: 'Maghrib', isha: 'Isha',
          middleNight: 'Middle of the Night', lastThird: 'Last Third of the Night',
          directionRes: 'Direction', compass: 'Compass',
          directionDesc: 'Bearing from true north toward the Kaaba.',
          compassDesc: 'Useful for compass-style mobile indicators.',
          inputLabel: 'Input', outputLabel: 'Output',
          obligatory: 'Obligatory', belowNisab: 'Below Nisab',
          zakatDue: 'Zakat Due', totalWealth: 'Total Wealth', wealthDesc: 'Savings + gold + silver',
          statusLabel: 'Status', preferredThreshold: 'Preferred threshold',
          goldStandard: 'Gold Standard', silverStandard: 'Silver Standard',
          thresholdReached: 'Threshold reached', thresholdNotReached: 'Threshold not reached',
          savingsTag: 'Savings', goldValueTag: 'Gold value', silverValueTag: 'Silver value',
          appliedRate: 'Applied rate',
          result: 'result', results: 'results',
          tzSource: 'Timezone source', methodTag: 'Method', highLatTag: 'High Latitude',
          gregorianTag: 'Gregorian', hijriTag: 'Hijri', directionTag: 'Direction',
          latTag: 'Latitude', lonTag: 'Longitude',
          /* Status / error */
          secretSaved: 'Secret saved.', secretCleared: 'Secret cleared.', ready: 'Ready',
          responseReceived: 'Response received',
          calculating: 'Calculating…', finding: 'Finding…', converting: 'Converting…', loading: 'Loading…',
          prayerErr: 'Prayer-times request failed.', qiblaErr: 'Qibla request failed.',
          hijriErr: 'Hijri conversion failed.', holidayErr: 'Holiday lookup failed.',
          namesErr: 'Names lookup failed.', zakatErr: 'Zakat calculation failed.',
          netPrayer: 'Network error while retrieving prayer times.',
          netQibla: 'Network error while calculating the Qibla direction.',
          netHijri: 'Network error while converting the date.',
          netHolidays: 'Network error while loading Islamic holidays.',
          netNames: 'Network error while loading the Names of Allah.',
          netZakat: 'Network error while calculating Zakat.',
          geoUnavail: 'Geolocation is not available in this browser.',
          locError: 'Unable to access your location.',
          langLabel: 'العربية'
        },
        ar: {
          eyebrow: 'أدوات المطور الحلال',
          heroDesc: 'أوقات الصلاة، اتجاه القبلة، التحويل الهجري، المناسبات الإسلامية، أسماء الله الحسنى، وحاسبة الزكاة — كل ذلك في عامل Cloudflare واحد.',
          pill1: 'Cloudflare Workers', pill2: 'مصادقة RapidAPI', pill3: 'أوقات صلاة مخزنة مؤقتاً', pill4: 'بيانات إسلامية منسقة',
          secretLabel: 'المفتاح السري لـ RapidAPI',
          secretNote: 'مخزن في متصفحك. مطلوب للمصادقة عبر بوابة RapidAPI.',
          saveSecret: 'حفظ المفتاح', clearSecret: 'مسح المفتاح',
          tabPrayer: 'أوقات الصلاة', tabQibla: 'القبلة', tabHijri: 'التقويم الهجري', tabHolidays: 'المناسبات', tabNames: 'أسماء الله', tabZakat: 'الزكاة',
          prayerTitle: 'محرك أوقات الصلاة',
          prayerSubtitle: 'احصل على أوقات الصلاة الدقيقة مع البحث عن المنطقة الزمنية دون إنترنت، وطرق حساب قابلة للتهيئة، وعصر حسب المذهب.',
          prayerBadge: '١٢ طريقة · دعم التخزين المؤقت',
          latLabel: 'خط العرض', lonLabel: 'خط الطول', dateLabel: 'التاريخ', tzLabel: 'المنطقة الزمنية',
          methodLabel: 'طريقة الحساب', madhabLabel: 'المذهب', hiLatLabel: 'قاعدة خطوط العرض العليا', cacheLabel: 'التخزين المؤقت',
          cacheUse: 'استخدام التخزين المؤقت', cacheFresh: 'جلب جديد',
          useMyLocation: 'استخدم موقعي', getPrayerTimes: 'احصل على أوقات الصلاة',
          qiblaTitle: 'بوصلة القبلة',
          qiblaSubtitle: 'احسب الاتجاه نحو الكعبة المشرفة من أي إحداثيات مع استجابة مدمجة مثالية للتطبيقات والأدوات.',
          qiblaBadge: 'رياضيات بحتة · بدون تخزين مؤقت', findQibla: 'تحديد اتجاه القبلة',
          hijriTitle: 'محوّل التاريخ الهجري',
          hijriSubtitle: 'حوّل بين التاريخين الميلادي والهجري مع بيانات وصفية للشهر تتيح للعميل عرض النتيجة مباشرةً.',
          hijriBadge: 'تحويل ثنائي الاتجاه',
          directionLabel: 'الاتجاه', hijriToHijri: 'من الميلادي إلى الهجري', hijriToGregorian: 'من الهجري إلى الميلادي',
          hijriCalendarLabel: 'التقويم الهجري المعتمد', countryLabel: 'الدولة', globalCalendar: 'عالمي (أم القرى)', monthProvenance: 'مصدر الشهر',
          useSampleDate: 'استخدم 1446-09-01', convertDate: 'تحويل التاريخ',
          holidaysTitle: 'المناسبات الإسلامية',
          holidaysSubtitle: 'استعلم بالسنة الميلادية أو الهجرية واحصل على قائمة مناسبات مرتبة مع كلا نظامي التقويم.',
          holidaysBadge: 'مناسبات منسقة',
          yearLabel: 'السنة', calendarLabel: 'التقويم', calGregorian: 'ميلادي', calHijri: 'هجري',
          loadHolidays: 'عرض المناسبات',
          namesTitle: 'أسماء الله الحسنى',
          namesSubtitle: 'اعرض الأسماء التسعة والتسعين كاملةً أو استهدف اسماً بعينه. تتضمن الاستجابة الكتابة العربية والنطق والمعنى.',
          namesBadge: 'بيانات ثابتة منسقة',
          nameNumberLabel: 'رقم الاسم', nameNumberPlaceholder: 'اتركه فارغاً للحصول على جميع الأسماء',
          randomName: 'اسم عشوائي', getNames: 'عرض الأسماء',
          zakatTitle: 'حاسبة الزكاة',
          zakatSubtitle: 'قدّر الزكاة الواجبة من المدخرات والذهب والفضة مع عرض حد النصاب لكليهما.',
          zakatBadge: 'نسبة 2.5%',
          savingsLabel: 'المدخرات', goldGramsLabel: 'الذهب (غرام)', silverGramsLabel: 'الفضة (غرام)',
          goldPriceLabel: 'سعر الذهب / غرام', silverPriceLabel: 'سعر الفضة / غرام',
          loadExample: 'تحميل مثال', calculateZakat: 'احسب الزكاة',
          footer1Title: 'جاهز لـ RapidAPI',
          footer1Desc: 'كل مسار محمي يقبل رأس المفتاح السري لـ RapidAPI المُحقن من البوابة.',
          footer2Title: 'نقطة فحص الصحة', footer3Title: 'ملف الشعار',
          openHealth: 'فتح /health', openLogo: 'فتح /logo.svg',
          rawJson: 'JSON الخام',
          nextPrayer: 'الصلاة القادمة', currentPrayer: 'الصلاة الحالية',
          unavailable: 'غير متاح', outsideRange: 'خارج نطاق اليوم',
          fajr: 'الفجر', sunrise: 'الشروق', dhuhr: 'الظهر', asr: 'العصر', maghrib: 'المغرب', isha: 'العشاء',
          middleNight: 'منتصف الليل', lastThird: 'آخر ثلث الليل',
          directionRes: 'الاتجاه', compass: 'البوصلة',
          directionDesc: 'الزاوية من الشمال الحقيقي نحو الكعبة المشرفة.',
          compassDesc: 'مفيد لمؤشرات البوصلة في التطبيقات.',
          inputLabel: 'المدخلات', outputLabel: 'النتيجة',
          obligatory: 'واجبة', belowNisab: 'دون النصاب',
          zakatDue: 'الزكاة الواجبة', totalWealth: 'إجمالي الثروة', wealthDesc: 'مدخرات + ذهب + فضة',
          statusLabel: 'الحالة', preferredThreshold: 'الحد المفضل',
          goldStandard: 'نصاب الذهب', silverStandard: 'نصاب الفضة',
          thresholdReached: 'تم بلوغ النصاب', thresholdNotReached: 'لم يُبلغ النصاب',
          savingsTag: 'المدخرات', goldValueTag: 'قيمة الذهب', silverValueTag: 'قيمة الفضة',
          appliedRate: 'نسبة مطبقة',
          result: 'نتيجة', results: 'نتائج',
          tzSource: 'مصدر المنطقة الزمنية', methodTag: 'الطريقة', highLatTag: 'خطوط العرض العليا',
          gregorianTag: 'ميلادي', hijriTag: 'هجري', directionTag: 'الاتجاه',
          latTag: 'خط العرض', lonTag: 'خط الطول',
          secretSaved: 'تم حفظ المفتاح.', secretCleared: 'تم مسح المفتاح.', ready: 'جاهز',
          responseReceived: 'تم استلام الاستجابة',
          calculating: 'جارٍ الحساب…', finding: 'جارٍ البحث…', converting: 'جارٍ التحويل…', loading: 'جارٍ التحميل…',
          prayerErr: 'فشل طلب أوقات الصلاة.', qiblaErr: 'فشل طلب القبلة.',
          hijriErr: 'فشل تحويل التاريخ.', holidayErr: 'فشل البحث عن المناسبات.',
          namesErr: 'فشل البحث عن الأسماء.', zakatErr: 'فشل حساب الزكاة.',
          netPrayer: 'خطأ في الشبكة أثناء جلب أوقات الصلاة.',
          netQibla: 'خطأ في الشبكة أثناء حساب اتجاه القبلة.',
          netHijri: 'خطأ في الشبكة أثناء تحويل التاريخ.',
          netHolidays: 'خطأ في الشبكة أثناء تحميل المناسبات الإسلامية.',
          netNames: 'خطأ في الشبكة أثناء تحميل أسماء الله.',
          netZakat: 'خطأ في الشبكة أثناء حساب الزكاة.',
          geoUnavail: 'خاصية تحديد الموقع غير متاحة في هذا المتصفح.',
          locError: 'تعذّر الوصول إلى موقعك.',
          langLabel: 'English'
        }
      };

      function t(key) {
        var tr = TRANSLATIONS[LANG];
        return (tr && tr[key] !== undefined) ? tr[key] : (TRANSLATIONS.en[key] || key);
      }

      function applyLanguage(lang) {
        LANG = lang;
        var isRtl = lang === 'ar';
        document.documentElement.lang = lang;
        document.documentElement.dir = isRtl ? 'rtl' : 'ltr';

        /* Translate all data-i18n elements */
        document.querySelectorAll('[data-i18n]').forEach(function (el) {
          var key = el.getAttribute('data-i18n');
          el.textContent = t(key);
        });

        /* Translate placeholder attributes */
        document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
          var key = el.getAttribute('data-i18n-placeholder');
          el.placeholder = t(key);
        });

        /* Translate select options */
        var cacheOpts = document.querySelectorAll('#prayer-nocache option');
        if (cacheOpts[0]) cacheOpts[0].textContent = t('cacheUse');
        if (cacheOpts[1]) cacheOpts[1].textContent = t('cacheFresh');

        var dirOpts = document.querySelectorAll('#hijri-direction option');
        if (dirOpts[0]) dirOpts[0].textContent = t('hijriToHijri');
        if (dirOpts[1]) dirOpts[1].textContent = t('hijriToGregorian');

        var calOpts = document.querySelectorAll('#holidays-calendar option');
        if (calOpts[0]) calOpts[0].textContent = t('calGregorian');
        if (calOpts[1]) calOpts[1].textContent = t('calHijri');

        localStorage.setItem(LANG_KEY, lang);
      }

      /* ── Bootstrap ────────────────────────────────────────────────── */
      var DEFAULT_SECRET = '';
      var SECRET_KEY = 'islamic-toolkit-api:proxy-secret';

      var proxySecretInput = document.getElementById('proxy-secret');
      var saveSecretBtn = document.getElementById('save-secret-btn');
      var clearSecretBtn = document.getElementById('clear-secret-btn');
      var tabButtons = Array.from(document.querySelectorAll('.tab-btn'));
      var panels = Array.from(document.querySelectorAll('.panel'));

      var browserTimezone = 'UTC';
      try {
        browserTimezone = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
      } catch (_e) {}

      hydrateDefaults();
      wireTabs();
      wireSecretControls();
      wireActions();
      wireLangToggle();

      /* Apply saved language after all wiring (so buttons are available) */
      applyLanguage(localStorage.getItem(LANG_KEY) || 'en');

      function hydrateDefaults() {
        var storedSecret = localStorage.getItem(SECRET_KEY) || '';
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

      function wireLangToggle() {
        document.getElementById('lang-btn').addEventListener('click', function () {
          applyLanguage(LANG === 'en' ? 'ar' : 'en');
        });
      }

      function wireTabs() {
        tabButtons.forEach(function (button) {
          button.addEventListener('click', function () {
            var target = button.getAttribute('data-tab');
            tabButtons.forEach(function (c) { c.classList.toggle('active', c === button); });
            panels.forEach(function (p) { p.classList.toggle('active', p.getAttribute('data-panel') === target); });
          });
        });
      }

      function wireSecretControls() {
        saveSecretBtn.addEventListener('click', function () {
          localStorage.setItem(SECRET_KEY, proxySecretInput.value.trim());
          flashStatus('prayer', t('secretSaved'), t('ready'));
        });
        clearSecretBtn.addEventListener('click', function () {
          localStorage.removeItem(SECRET_KEY);
          proxySecretInput.value = '';
          flashStatus('prayer', t('secretCleared'), t('ready'));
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

      function useCurrentLocation(latId, lonId) {
        if (!navigator.geolocation) { alert(t('geoUnavail')); return; }
        navigator.geolocation.getCurrentPosition(
          function (pos) {
            document.getElementById(latId).value = pos.coords.latitude.toFixed(4);
            document.getElementById(lonId).value = pos.coords.longitude.toFixed(4);
          },
          function () { alert(t('locError')); },
          { enableHighAccuracy: true, timeout: 10000 }
        );
      }

      function getSecret() { return proxySecretInput.value.trim(); }

      function flashStatus(prefix, left, right) {
        var s = document.getElementById(prefix + '-status');
        s.classList.add('show');
        s.innerHTML = '<span>' + escapeHtml(left) + '</span><span>' + escapeHtml(right) + '</span>';
      }

      function setBusy(prefix, isBusy, busyKey) {
        var btn = document.getElementById(prefix + '-submit-btn');
        if (!btn) return;
        btn.disabled = isBusy;
        if (isBusy) {
          btn.textContent = t(busyKey);
        } else {
          var key = btn.getAttribute('data-i18n');
          if (key) btn.textContent = t(key);
        }
      }

      function clearResult(prefix) {
        document.getElementById(prefix + '-error').classList.remove('show');
        document.getElementById(prefix + '-error').textContent = '';
        document.getElementById(prefix + '-output').innerHTML = '';
        var rw = document.getElementById(prefix + '-raw-wrapper');
        rw.style.display = 'none';
        document.getElementById(prefix + '-raw').textContent = '';
      }

      function showError(prefix, message) {
        var e = document.getElementById(prefix + '-error');
        e.textContent = message;
        e.classList.add('show');
      }

      function showRaw(prefix, payload) {
        document.getElementById(prefix + '-raw').textContent = JSON.stringify(payload, null, 2);
        document.getElementById(prefix + '-raw-wrapper').style.display = 'block';
      }

      async function apiGet(path, params) {
        var query = new URLSearchParams();
        Object.keys(params).forEach(function (k) {
          var v = params[k];
          if (v !== undefined && v !== null && String(v).trim().length > 0) query.set(k, String(v));
        });
        var headers = {};
        var secret = getSecret();
        if (secret) headers['X-RapidAPI-Proxy-Secret'] = secret;
        var start = performance.now();
        var response = await fetch(path + '?' + query.toString(), { headers: headers });
        var duration = Math.round(performance.now() - start);
        var payload = await response.json();
        return { response: response, payload: payload, duration: duration };
      }

      function updateStatus(prefix, result) {
        var s = document.getElementById(prefix + '-status');
        s.classList.add('show');
        var cache = result.response.headers.get('X-Cache');
        var right = 'HTTP ' + result.response.status + ' · ' + result.duration + 'ms';
        if (cache) right += ' · X-Cache ' + cache;
        s.innerHTML = '<span>' + escapeHtml(t('responseReceived')) + '</span><span>' + escapeHtml(right) + '</span>';
      }

      async function handlePrayer() {
        var prefix = 'prayer';
        clearResult(prefix);
        setBusy(prefix, true, 'calculating');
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
            showError(prefix, result.payload.message || t('prayerErr'));
            return;
          }
          var tm = result.payload.timings;
          var html = '<div class="highlight-grid">';
          html += highlightCard(t('nextPrayer'), result.payload.next_prayer ? result.payload.next_prayer.name + ' · ' + result.payload.next_prayer.time.formatted : t('unavailable'), t('tzSource') + ': ' + result.payload.coordinates.timezone);
          html += highlightCard(t('currentPrayer'), result.payload.current_prayer || t('outsideRange'), t('methodTag') + ': ' + result.payload.settings.method + ' · ' + result.payload.settings.madhab);
          html += '</div><div class="result-grid">';
          html += timeCard(t('fajr'), tm.fajr.formatted, tm.fajr.iso);
          html += timeCard(t('sunrise'), tm.sunrise.formatted, tm.sunrise.iso);
          html += timeCard(t('dhuhr'), tm.dhuhr.formatted, tm.dhuhr.iso);
          html += timeCard(t('asr'), tm.asr.formatted, tm.asr.iso);
          html += timeCard(t('maghrib'), tm.maghrib.formatted, tm.maghrib.iso);
          html += timeCard(t('isha'), tm.isha.formatted, tm.isha.iso);
          html += '</div><div class="highlight-grid">';
          html += highlightCard(t('middleNight'), result.payload.sunnah.middle_of_the_night.formatted, result.payload.sunnah.middle_of_the_night.iso);
          html += highlightCard(t('lastThird'), result.payload.sunnah.last_third_of_the_night.formatted, result.payload.sunnah.last_third_of_the_night.iso);
          html += '</div><div class="tag-row">';
          html += tag(t('gregorianTag') + ' ' + result.payload.date.gregorian.iso);
          html += tag(t('hijriTag') + ' ' + result.payload.date.hijri.iso);
          html += tag(t('highLatTag') + ' ' + result.payload.settings.high_latitude_rule);
          html += tag(t('tzSource') + ' ' + result.payload.coordinates.timezone_source);
          html += '</div>';
          document.getElementById(prefix + '-output').innerHTML = html;
        } catch (_e) {
          showError(prefix, t('netPrayer'));
        } finally {
          setBusy(prefix, false);
        }
      }

      async function handleQibla() {
        var prefix = 'qibla';
        clearResult(prefix);
        setBusy(prefix, true, 'finding');
        try {
          var result = await apiGet('/qibla', {
            latitude: document.getElementById('qibla-latitude').value,
            longitude: document.getElementById('qibla-longitude').value
          });
          updateStatus(prefix, result);
          showRaw(prefix, result.payload);
          if (!result.response.ok) {
            showError(prefix, result.payload.message || t('qiblaErr'));
            return;
          }
          var html = '<div class="highlight-grid">';
          html += '<article class="highlight-card"><small class="metric-label">' + escapeHtml(t('directionRes')) + '</small><div class="big-number">' + escapeHtml(String(result.payload.direction)) + '<span style="font-size:22px">°</span></div><p class="metric-footnote">' + escapeHtml(t('directionDesc')) + '</p></article>';
          html += '<article class="highlight-card"><small class="metric-label">' + escapeHtml(t('compass')) + '</small><div class="big-number">' + escapeHtml(result.payload.compass) + '</div><p class="metric-footnote">' + escapeHtml(t('compassDesc')) + '</p></article>';
          html += '</div><div class="tag-row">';
          html += tag(t('latTag') + ' ' + result.payload.coordinates.latitude);
          html += tag(t('lonTag') + ' ' + result.payload.coordinates.longitude);
          html += '</div>';
          document.getElementById(prefix + '-output').innerHTML = html;
        } catch (_e) {
          showError(prefix, t('netQibla'));
        } finally {
          setBusy(prefix, false);
        }
      }

      async function handleHijri() {
        var prefix = 'hijri';
        clearResult(prefix);
        setBusy(prefix, true, 'converting');
        try {
          var result = await apiGet('/hijri', {
            date: document.getElementById('hijri-date').value,
            direction: document.getElementById('hijri-direction').value,
            calendar: document.getElementById('hijri-calendar').value
          });
          updateStatus(prefix, result);
          showRaw(prefix, result.payload);
          if (!result.response.ok) {
            showError(prefix, result.payload.message || t('hijriErr'));
            return;
          }
          var inp = result.payload.input;
          var out = result.payload.output;
          var inMeta = inp.month_name_ar ? inp.month_name_en + ' · ' + inp.month_name_ar : inp.month_name_en + ' · ' + inp.weekday_en;
          var outMeta = out.month_name_ar ? out.month_name_en + ' · ' + out.month_name_ar : out.month_name_en + ' · ' + out.weekday_en;
          var html = '<div class="highlight-grid">';
          html += highlightCard(t('inputLabel'), inp.iso, inMeta);
          html += highlightCard(t('outputLabel'), out.iso, outMeta);
          html += '</div><div class="tag-row">' + tag(t('directionTag') + ' ' + result.payload.direction) + tag(result.payload.calendar.name_en) + tag(t('monthProvenance') + ': ' + result.payload.calendar.month_provenance) + '</div>';
          document.getElementById(prefix + '-output').innerHTML = html;
        } catch (_e) {
          showError(prefix, t('netHijri'));
        } finally {
          setBusy(prefix, false);
        }
      }

      async function handleHolidays() {
        var prefix = 'holidays';
        clearResult(prefix);
        setBusy(prefix, true, 'loading');
        try {
          var params = {
            year: document.getElementById('holidays-year').value,
            calendar: document.getElementById('holidays-calendar').value
          };
          var country = document.getElementById('holidays-country').value;
          if (country) params.country = country;
          var result = await apiGet('/holidays', params);
          updateStatus(prefix, result);
          showRaw(prefix, result.payload);
          if (!result.response.ok) {
            showError(prefix, result.payload.message || t('holidayErr'));
            return;
          }
          var html = '<div class="tag-row">' + tag(result.payload.hijri_calendar.name_en) + (result.payload.country ? tag(result.payload.country) : '') + '</div><div class="timeline">';
          result.payload.holidays.forEach(function (h) {
            html += '<article class="timeline-card">';
            html += '<div class="timeline-date">' + escapeHtml(h.gregorian.iso) + '<br />' + escapeHtml(h.hijri.iso) + '</div>';
            html += '<div><h3>' + escapeHtml(h.name_en) + '</h3><p><span class="arabic" style="font-size:20px;display:block;margin-bottom:4px">' + escapeHtml(h.name_ar) + '</span>' + escapeHtml(h.description) + '</p><div class="tag-row">' + tag(h.category) + tag(h.gregorian.month_name_en) + '</div></div>';
            html += '</article>';
          });
          html += '</div>';
          document.getElementById(prefix + '-output').innerHTML = html;
        } catch (_e) {
          showError(prefix, t('netHolidays'));
        } finally {
          setBusy(prefix, false);
        }
      }

      async function handleNames() {
        var prefix = 'names';
        clearResult(prefix);
        setBusy(prefix, true, 'loading');
        try {
          var params = {};
          var number = document.getElementById('names-number').value;
          if (number) params.number = number;
          var result = await apiGet('/names', params);
          updateStatus(prefix, result);
          showRaw(prefix, result.payload);
          if (!result.response.ok) {
            showError(prefix, result.payload.message || t('namesErr'));
            return;
          }
          var countWord = result.payload.count === 1 ? t('result') : t('results');
          var html = '<div class="tag-row">' + tag(result.payload.count + ' ' + countWord) + '</div><div class="names-grid">';
          result.payload.items.forEach(function (item) {
            html += '<article class="name-card">';
            html += '<div><span class="name-number">' + escapeHtml(String(item.number)) + '</span><div class="arabic">' + escapeHtml(item.arabic) + '</div><h3>' + escapeHtml(item.transliteration) + '</h3></div>';
            html += '<p>' + escapeHtml(item.meaning_en) + '</p>';
            html += '</article>';
          });
          html += '</div>';
          document.getElementById(prefix + '-output').innerHTML = html;
        } catch (_e) {
          showError(prefix, t('netNames'));
        } finally {
          setBusy(prefix, false);
        }
      }

      async function handleZakat() {
        var prefix = 'zakat';
        clearResult(prefix);
        setBusy(prefix, true, 'calculating');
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
            showError(prefix, result.payload.message || t('zakatErr'));
            return;
          }
          var html = '<div class="zakat-grid">';
          html += '<article class="highlight-card"><small class="metric-label">' + escapeHtml(t('zakatDue')) + '</small><div class="big-number">' + money(result.payload.zakat_due) + '</div><p class="metric-footnote">' + escapeHtml(t('appliedRate')) + ': ' + escapeHtml(String(result.payload.zakat_rate * 100)) + '%</p></article>';
          html += '<article class="result-card"><small class="metric-label">' + escapeHtml(t('totalWealth')) + '</small><div class="metric-value">' + money(result.payload.total_wealth) + '</div><div class="sub-value">' + escapeHtml(t('wealthDesc')) + '</div></article>';
          html += '<article class="result-card"><small class="metric-label">' + escapeHtml(t('statusLabel')) + '</small><div class="metric-value">' + escapeHtml(result.payload.is_obligatory ? t('obligatory') : t('belowNisab')) + '</div><div class="sub-value">' + escapeHtml(t('preferredThreshold')) + ' ' + money(result.payload.nisab.preferred_threshold) + '</div></article>';
          html += '</div><div class="highlight-grid">';
          html += highlightCard(t('goldStandard'), money(result.payload.nisab.gold_standard), result.payload.standards.gold ? t('thresholdReached') : t('thresholdNotReached'));
          html += highlightCard(t('silverStandard'), money(result.payload.nisab.silver_standard), result.payload.standards.silver ? t('thresholdReached') : t('thresholdNotReached'));
          html += '</div><div class="tag-row">';
          html += tag(t('savingsTag') + ' ' + money(result.payload.assets.savings));
          html += tag(t('goldValueTag') + ' ' + money(result.payload.assets.gold_value));
          html += tag(t('silverValueTag') + ' ' + money(result.payload.assets.silver_value));
          html += '</div>';
          document.getElementById(prefix + '-output').innerHTML = html;
        } catch (_e) {
          showError(prefix, t('netZakat'));
        } finally {
          setBusy(prefix, false);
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
        return '$' + Number(value || 0).toFixed(2);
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
