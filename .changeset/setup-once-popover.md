---
"@quartz-community/plugin-template": patch
---

The example script sets each component up once: `render` (encrypted-pages fires one after an unlock) used to bind its click and keyboard handlers again, so a click or the shortcut ran twice. It also sets up components inside popover previews on Quartz 5.6's `popover` event (declared as an optional capability), and the README covers `render`, `popover` and offline builds. Depends on `@quartz-community/types` 1.8.
