# Contributing to Awqat

Thanks for helping. Awqat is a small side project, maintained on a best-effort basis, so focused issues and small pull requests get the quickest answer.

## What helps most

- **Prayer times that don't match your mosque.** Use the "Prayer times don't match my mosque" issue form. Include your city, the calculation method and Asr time shown in the settings, and the times you expected. A link to your mosque's or ministry's timetable helps a lot.
- **Translation fixes or a new language.** Use the translation issue form, or open a pull request against `lib/i18n/` (popup) and `site/src/i18n/` (website).
- **Bugs.** Use the bug report form, with your browser and Awqat version.

Before starting on a new feature, please open an issue first. Awqat stays small on purpose (no adhan audio, no dashboard), so it's worth agreeing on scope before you write code.

## Development

You need Node 24 and pnpm 10 (`corepack enable` picks the exact pnpm version).

```sh
pnpm install
pnpm dev           # Chrome with the extension loaded, reloads on change
pnpm dev:firefox   # same for Firefox
pnpm check         # lint, typecheck, tests, both builds
```

The website lives in `site/` and has its own `pnpm install`, `pnpm preview`, `pnpm lint` and `pnpm test`.

## Pull requests

- One change per pull request, with a short description of what and why.
- `pnpm check` must pass. CI runs the same checks.
- Code is formatted and linted with Biome (`pnpm format` fixes most issues). Prayer logic changes need a test in `tests/`.
- If a change adds a permission or sends any new data off the device, update the privacy policy (`site/src/pages/privacy-copy.tsx`) and `store/listing.md` in the same pull request.
- Religious text (adhan, du'a, hadith) must cite its source in a code comment. It is never written from memory.
- For UI changes, add a screenshot in English and Arabic (RTL).

## Code of conduct

This project follows the [Contributor Covenant](CODE_OF_CONDUCT.md). By taking part, you agree to uphold it.
