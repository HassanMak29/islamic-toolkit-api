# Islamic Toolkit API

Prayer times, Qibla direction, Hijri conversion, Islamic holidays, the 99 Names of Allah, and Zakat calculations in one API.

Built on Cloudflare Workers with Hono.

## What It Does

- Daily prayer times with multiple calculation methods and madhab support
- Qibla direction from any latitude and longitude
- Gregorian to Hijri and Hijri to Gregorian conversion
- Country-specific Hijri calendars (Umm al-Qura, Algeria, Egypt, Morocco, Tunisia)
- Islamic holiday lookup by Hijri or Gregorian year, adjusted per country
- Full 99 Names dataset or lookup by number
- Zakat calculation with gold and silver nisab thresholds
- Browser tester UI for manual exploration
- KV-backed caching for repeated prayer time requests

## Endpoints

| Method | Path                                                                   | Description                                                 |
| ------ | ---------------------------------------------------------------------- | ----------------------------------------------------------- |
| GET    | `/prayer-times?latitude=<lat>&longitude=<lng>`                         | Prayer times, sunnah times, current prayer, and next prayer |
| GET    | `/qibla?latitude=<lat>&longitude=<lng>`                                | Qibla direction and compass heading                         |
| GET    | `/hijri?direction=toHijri&date=2026-04-12&calendar=algeria`            | Convert between Gregorian and Hijri dates                   |
| GET    | `/holidays?calendar=gregorian&year=2026&country=DZ`                    | Islamic holiday calendar data                               |
| GET    | `/calendars`                                                           | Supported Hijri calendars and their announced coverage      |
| GET    | `/names`                                                               | All 99 Names of Allah                                       |
| GET    | `/names?number=1`                                                      | Single Name of Allah by number                              |
| GET    | `/zakat?savings=5000&gold_price_per_gram=85&silver_price_per_gram=1.1` | Zakat calculation with nisab comparison                     |
| GET    | `/health`                                                              | Public health check                                         |
| GET    | `/`                                                                    | Browser tester UI                                           |

## Country Hijri Calendars

Islamic months begin on local moon-sighting announcements, so a Gregorian date can
fall in a different Hijri month depending on the country. Pass `calendar=<id>` to
`/hijri` or `country=<ISO-3166 alpha-2>` to `/holidays`.

| Calendar id             | Country | Authority                              | Announced data |
| ----------------------- | ------- | -------------------------------------- | -------------- |
| `umm-al-qura` (default) | SA      | Umm al-Qura Calendar (KACST)           | Calculated     |
| `algeria`               | DZ      | Ministry of Religious Affairs          | 1446–1448 AH   |
| `egypt`                 | EG      | Dar al-Ifta al-Misriyyah               | 1446–1448 AH   |
| `morocco`               | MA      | Ministry of Habous and Islamic Affairs | 1446–1448 AH   |
| `tunisia`               | TN      | Ministry of Religious Affairs          | 1446–1448 AH   |

Every response labels the month it used:

- `announced` — first Gregorian day of that Hijri month confirmed by the authority.
- `derived` — filled between two announced months, keeping month lengths at 29–30 days.
- `estimated` — extrapolated with Umm al-Qura month lengths outside the announced range.
- `calculated` — the Umm al-Qura algorithm itself.

```bash
curl ".../hijri?direction=toHijri&date=2026-02-19&calendar=algeria"
```

```json
{
  "direction": "toHijri",
  "calendar": {
    "id": "algeria",
    "name_en": "Algeria — Ministry of Religious Affairs",
    "country_code": "DZ",
    "method": "announced",
    "month_provenance": "announced",
    "month_length": 29,
    "last_verified": "2026-12-10"
  },
  "output": { "iso": "1447-09-01", "month_name_en": "Ramadan" }
}
```

`GET /calendars` lists every calendar with its authority, sources, verification
date, and the Hijri months that have announced data.

### Adding a country or year

Anchors live in [`src/data/calendars.ts`](src/data/calendars.ts). Append one entry
per confirmed month start, cite the source URL, refresh `last_verified`, and run
`npm test`. The resolver fills the gaps automatically and rejects inconsistent
anchor sets.

## Example Response

```json
{
  "coordinates": {
    "latitude": 36.7538,
    "longitude": 3.0588
  },
  "direction": 101.49,
  "compass": "E"
}
```

## Direct Worker Testing

All feature routes are protected so requests cannot bypass the intended API gateway flow. The only public routes are `/`, `/health`, and `/logo.svg`.

Live worker URL:

```bash
https://islamic-toolkit-api.hassanmakhloufi.workers.dev
```

If you want to test protected routes against the worker directly as the owner, send the configured `X-RapidAPI-Proxy-Secret` header:

```bash
curl "https://islamic-toolkit-api.hassanmakhloufi.workers.dev/qibla?latitude=36.7538&longitude=3.0588" \
  -H "X-RapidAPI-Proxy-Secret: YOUR_PROXY_SECRET" | jq
```

Health is public:

```bash
curl "https://islamic-toolkit-api.hassanmakhloufi.workers.dev/health" | jq
```

## Local Development

Requires Node.js 22.12+ (Hono 5 and Wrangler 4.173 need a modern Node runtime).

```bash
npm install
npm run dev
```

Formatting is enforced with Prettier via a Husky pre-commit hook:

```bash
npm run format        # write formatting fixes
npm run format:check  # verify without writing
```

## Testing

```bash
npm run type-check
npm test
```

The suite covers all calendars, announced-anchor consistency, month lengths,
round-trip conversions, holiday shifting, and the route contracts.

## Deployment Notes

```bash
# Set or rotate the production secret
npx wrangler secret put RAPIDAPI_PROXY_SECRET --name islamic-toolkit-api

# Deploy the worker
npm run deploy
```

KV binding required in `wrangler.toml`:

- `ISLAMIC_CACHE`
