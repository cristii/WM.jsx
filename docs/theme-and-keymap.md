# Theme And Keymap

## Active Theme

The active theme is exported from `src/config/index.ts`:

```ts
export const activeTheme = minimalBlueTheme;
```

Change that export to `gruvboxTheme` or another theme object to switch themes.

## New Themes

Create a file in `src/themes/` that exports a `WMTheme`. Keep the shape defined in `src/config/theme.ts`, then export it from `src/config/index.ts`.

## Keymap

Edit `src/config/keymap.ts` to change shortcuts. The MVP uses browser keyboard events, so shortcuts only fire while the Tauri window has focus.

`Mod` means `event.metaKey` in React. Real global key support is planned for Rust X11 key grabs in `src-tauri/src/wm/keybinds.rs`.
