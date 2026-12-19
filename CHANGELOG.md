# Changelog

## 0.1.1

### Patch Changes

- 7eacbea: The example transformer's `addHeadingSlugs` option now gives headings their ids with the shared `HeadingSlugger` from `@quartz-community/utils` instead of `rehype-slug`. The ids are the same as before, and the package no longer depends on `rehype-slug`.
- a98c35a: Stop bundling `preact` and the other `SINGLETON_EXTERNALS`. tsup checks `noExternal` first, so `noExternal: [/.*/]` overrode them, and every plugin built from the template shipped its own copy of Preact.
- 33f79a1: The example script sets each component up once: `render` (encrypted-pages fires one after an unlock) used to bind its click and keyboard handlers again, so a click or the shortcut ran twice. It also sets up components inside popover previews on Quartz 5.6's `popover` event (declared as an optional capability), and the README covers `render`, `popover` and offline builds. Depends on `@quartz-community/types` 1.8.

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/)
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- Initial Quartz community plugin template.
