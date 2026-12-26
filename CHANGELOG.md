# Changelog

All notable changes to this SDK. Format: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/); versions follow [semver](https://semver.org/) (see STABILITY.md).

## [Unreleased]

### Removed

- **Breaking.** Feature flags and experiments are gone: `useFlag`, `useFlagValue`, `useFlagResult`, `useFlagValueResult` and the flag types.

### Migration

- Use a feature flag product (any OpenFeature provider, for example) for flags and experiments.

## [0.5.0] - 2026-12-22

The deprecation-notice period and the release-candidate week were waived for this pre-1.0 release; see Migration.

### Added

- `useFlagResult`, `useFlagValue`, `useFlagValueResult`, `useProfileResult`,
  `useRecommendationsResult`, `useMessages` and `usePreferences` return refs of
  `{ data, status, error }` (with `refresh()` and the store's write methods) over the same stores as
  Svelte and React. Types `Result`, `ResultStatus`, `FlagsDocument`, `InAppMessage`.

### Changed

- Breaking install: `@bivrotha/sdk` is now a peer dependency (`>=0.4.0 <1`), no longer a dependency, so your app and
  `@bivrotha/vue` resolve one copy of the SDK (two copies keep separate queues and consent state; the SDK
  now throws `two copies of @bivrotha/sdk are loaded` when it finds a second one). Install
  it next to the binding: `npm i @bivrotha/sdk @bivrotha/vue`.
- Source maps (with sources) ship in the package.
- Feature-key examples use `features(["affinity:*", "intent"])` and a result like `{ "affinity:commerce.fashion": 0.7, intent: 2 }` instead of `interest.*`, which the edge never served. Glob rule: `*` matches any run of characters, including `/`, `.` and `:`.

### Migration

- Add `@bivrotha/sdk` to your own dependencies if it is not there yet; with pnpm, `pnpm why @bivrotha/sdk` must show one version (`pnpm.overrides` forces it).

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
