<p align="center">
  <img src="site/public/favicon.svg" width="96" height="96" alt="Awqat icon: five dots forming a mihrab arch">
</p>

<h1 align="center">Awqat · أوقات</h1>

<p align="center">
  The time left until the next prayer, right in your browser toolbar.
</p>

<p align="center">
  <a href="https://chromewebstore.google.com/detail/odhdbaelkeelbdfneobllbekmmpaihpd">Chrome Web Store</a> ·
  <a href="https://addons.mozilla.org/firefox/addon/awqat/">Firefox Add-ons</a>
</p>

## What it does

Awqat puts a countdown to the next prayer on the extension's toolbar badge (`23`) in the last half hour before it, and makes the badge glow softly when the prayer time arrives. Click it to see today's five prayer times. There's no dashboard, no ads and no account.

- **Lives in your toolbar:** the badge counts down the last 30 minutes before each prayer (pin Awqat from the Extensions menu to see it). Hover it any time to see the exact time ("Asr at 15:42").
- **Glows and notifies when it's time:** the badge pulses for one minute at each prayer and a system notification appears. You can turn either off.
- **Adhan on the page (optional, off by default):** at prayer time the page you're on dims, its edges glow green, and the adhan, the du'a after it and a short hadith appear line by line for one minute. No sound. Click or press Esc to close it.
- **Your countdown window:** the badge counts down the last 15, 30 or 60 minutes before a prayer, or all the time.
- **Hijri date and Jumu'ah:** the popup shows today's Hijri date (Umm al-Qura, turning over at Maghrib, adjustable by ±2 days to match your country's moon sighting) and names Friday's Dhuhr Jumu'ah.
- **Right for where you pray:** prayer times are computed on your device. The calculation method is picked from your country, and you can move any prayer a few minutes earlier or later to match your mosque.
- **Speaks your language:** English, French and Arabic, with a full right-to-left layout. Numbers use Western digits everywhere.
- **Light and dark:** follows your browser's theme, or you can pick one.
- **Chrome and Firefox** from one codebase.

Five prayers only. Sunrise isn't a prayer, so after Fajr the countdown goes straight to Dhuhr.

## Privacy

- Prayer times are computed offline with [adhan-js](https://github.com/batoulapps/adhan-js).
- If you tap "Use my location", your coordinates are sent once to [BigDataCloud](https://www.bigdatacloud.com) to get your city's name. If you search for a city instead, the text you type is sent to [Open-Meteo](https://open-meteo.com).
- Nothing else leaves your device: no analytics and no tracking. The extension asks for five permissions only: `storage`, `alarms`, `geolocation`, `notifications` and `scripting`.
- Access to all sites is optional and asked for only when you turn on "Adhan on the page". It's used only to draw the overlay on the tab you're on at prayer time. Awqat reads nothing from the page.

The full policy is at [awqat.ayoub3bidi.me/privacy](https://awqat.ayoub3bidi.me/privacy).

## Calculation methods

The method is chosen from your country, and you can always change it in the settings.

| Country | Method |
| --- | --- |
| Tunisia | Ministry of Religious Affairs: Fajr 18°, Isha 18° (checked against the ministry's published times for Tunis) |
| Algeria | Fajr 18°, Isha 17° |
| Morocco | Ministry of Habous: Fajr 19°, Isha 17°, Dhuhr +5 min, Maghrib +5 min (checked against the ministry's published times for Rabat and Casablanca) |
| Egypt | Egyptian General Authority |
| Saudi Arabia | Umm al-Qura |
| UAE, Qatar, Kuwait, Turkey, Singapore, Iran | Each country's own preset |
| US, Canada | ISNA (North America) |
| UK | Moonsighting Committee |
| Pakistan, India, Bangladesh, Afghanistan | Karachi (Hanafi Asr by default) |
| Everywhere else | Muslim World League |

## Repository layout

| Path | What's in it |
| --- | --- |
| `site/` | The website: a landing page and a privacy policy in EN/FR/AR. It's built with React and Tailwind, prerendered to static HTML, and deployed to Cloudflare. |
| _root_ | The extension (WXT, TypeScript, React, Tailwind). |

### Run the website locally

You need Node 24 and pnpm 10.

```sh
cd site
pnpm install
pnpm preview   # build, then serve on http://localhost:4321
pnpm lint      # Biome
pnpm test      # checks the built pages (run `pnpm build` first)
```

Pushes to `main` that touch `site/` deploy the site automatically once lint, build and tests pass.

### Build the extension from source

You need Node 24 and pnpm 10 (`corepack enable` picks the exact pnpm version from `package.json`). This works from a clone of the repo or from the `awqat-<version>-sources.zip` attached to each release.

```sh
pnpm install --frozen-lockfile
pnpm zip           # .output/awqat-<version>-chrome.zip
pnpm zip:firefox   # .output/awqat-<version>-firefox.zip and awqat-<version>-sources.zip
```

The files inside these zips are the same as in the ones uploaded to the Chrome Web Store and Firefox Add-ons. The zips are also attached to every [GitHub release](https://github.com/ayoub3bidi/awqat/releases).

To try it unpacked: `pnpm build` (or `pnpm build:firefox`), then load `.output/chrome-mv3` from `chrome://extensions` with Developer mode on, or `.output/firefox-mv3/manifest.json` from `about:debugging` in Firefox.

To develop: `pnpm dev` (or `pnpm dev:firefox`) opens a browser with the extension loaded and reloads it on every change. `pnpm check` runs lint, typecheck, tests and both builds.

## Contributing

Issues and pull requests are welcome, especially:

- prayer times that don't match your local mosque (please include your city, method and the times you expected);
- translation fixes, or a new language.

This is a side project, maintained on a best-effort basis. See [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request, and [SECURITY.md](SECURITY.md) to report a vulnerability.

## License and support

[MIT](LICENSE) © 2026 Ayoub Abidi. If Awqat is useful to you, you can [sponsor it on GitHub](https://github.com/sponsors/ayoub3bidi).
