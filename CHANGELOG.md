# Changelog

All notable changes to this project will be documented in this file.

## [1.1.0] - 2026-12-15

### Added
- Added convenience constructor support `new caBRAPI(apiKey)` and `new CoreClient.Options(apiKey)` alongside fluent `.apiKey()` / `.baseURL()`.

### Changed
- Simplified `CoreClient` and `CoreClientOptions` to no longer require a `ClientMode` argument.

### Removed
- Removed `ClientMode`, `CoreClient.Mode` (`PUBLIC`/`PRIVATE`), `isBrowser`, `isPrivate()`, `isPublic()`, `assertPrivate()`, and all `core.isPrivate()` guards across the 29 module endpoint files.
