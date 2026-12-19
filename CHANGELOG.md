# Changelog

All notable changes to this SDK. Format: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/); versions follow [semver](https://semver.org/) (see STABILITY.md).

## [Unreleased]

### Changed

- Feature-key examples use `features(["affinity:*", "intent"])` and a result like `{ "affinity:commerce.fashion": 0.7, intent: 2 }` instead of `interest.*`, which the edge never served. Glob rule: `*` matches any run of characters, including `/`, `.` and `:`.

## [0.4.0] - 2026-12-18

### Added

- `bv.useLookalike(context, options)` and `bv.useLookalikeScore(seed, options)`: refs of the
  lookalike answer / seed score for the current visitor, null until loaded.
- Re-exports `BivrothaError` and the `RecItems` / `RemovedItem` types.

## [0.3.0] - 2026-12-18

### Changed

- Version aligned to 0.3.0 with every other Bivrotha SDK.

## [0.1.0] - 2026-12-17

### Added

- Vue 3 bindings for `@bivrotha/sdk`: `createBivrothaVue(vue)` with `plugin`, `useBivrotha`, `useFlag`, `useProfile`, `useRecommendations`, `useConsent` and `trackRouter` (vue-router page views).
