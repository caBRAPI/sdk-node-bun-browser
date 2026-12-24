# Changelog

All notable changes to this project will be documented in this file.

## [24.12.2026]

### Changed

- Updated GitHub Actions CI (`.github/workflows/ci.yml`) to trigger on `latest` and `pull_request` with `paths-ignore` and branch-scoped `concurrency`.
- Updated `@biomejs/biome` from `2.6.11` to `2.6.12`.

## [16.12.2026] - 1.2.0

### Added

- Added `affiliates` module (`client.affiliates`) with full support for listing/filtering with offset and cursor pagination plus optional statistics/metrics (`get`), creating (`post`), updating (`put`), deleting (`delete`), and public referral click tracking (`trackClick`).
- Re-exported `Affiliates` class and all strict affiliate TypeScript types from `@cabrapi/sdk`.
- Added unit tests for the `affiliates` module using Node's native test runner (`npm test`) and updated `README.md` with usage examples.

### Security

- Restricted `createAxios` (`src/core/http.ts`) to only attach the `Authorization` header when the target URL host matches `baseURL`, preventing API key leakage to third-party hosts.

## [1.1.1] - 2026-12-15

### Fixed

- Pinned `typescript` to `^6.0.3` for `tsup` / `rollup-plugin-dts` compatibility during build and publish.

## [1.1.0] - 2026-12-15

### Added

- Added convenience constructor support `new caBRAPI(apiKey)` and `new CoreClient.Options(apiKey)` alongside fluent `.apiKey()` / `.baseURL()`.

### Changed

- Simplified `CoreClient` and `CoreClientOptions` to no longer require a `ClientMode` argument.

### Removed

- Removed `ClientMode`, `CoreClient.Mode` (`PUBLIC`/`PRIVATE`), `isBrowser`, `isPrivate()`, `isPublic()`, `assertPrivate()`, and all `core.isPrivate()` guards across the 29 module endpoint files.
