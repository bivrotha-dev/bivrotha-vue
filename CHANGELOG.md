# Changelog

All notable changes to this SDK. Format: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/); versions follow [semver](https://semver.org/) (see STABILITY.md).

## [Unreleased]

### Added

- `bv.useLookalike(context, options)`: a ref of the lookalike answer for the current anonymous
  visitor, null until loaded.

## [0.3.0] - 2026-12-18

### Changed

- Version aligned to 0.3.0 with every other Bivrotha SDK.

## [0.1.0] - 2026-12-17

### Added

- Vue 3 bindings for `@bivrotha/sdk`: `createBivrothaVue(vue)` with `plugin`, `useBivrotha`, `useFlag`, `useProfile`, `useRecommendations`, `useConsent` and `trackRouter` (vue-router page views).
