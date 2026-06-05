# WM.jsx

WM.jsx is a Linux window manager prototype built with Tauri v2, React, TypeScript, Rust, and X11 through `x11rb`.

The MVP is X11-only and is intended to run safely inside a nested Xephyr display. Do not test it as your main host window manager yet.

## Project Identity

- Product name: `WM.jsx`
- Repo name: `wm-jsx`
- Rust crate name: `wm_jsx`
- Tauri identifier: `dev.wmjsx.app`
- Native backend: X11 via `x11rb`
- MVP test target: Xephyr nested X11 display

## Architecture

Rust owns X11 window management:

- Connects to the X11 server with `x11rb::connect(None)`
- Selects root window `SUBSTRUCTURE_REDIRECT` and `SUBSTRUCTURE_NOTIFY`
- Handles `MapRequest`, `DestroyNotify`, and `UnmapNotify`
- Tracks managed native windows in shared `Arc<Mutex<WMState>>`
- Exposes Tauri commands for resize, close, focus, workspace switching, config reload, and quit

React owns the overlay UI:

- Transparent fullscreen Tauri window
- Top panel
- Workspace switcher
- Status area
- Theme UI
- Keymap help overlay
- MVP frontend tiling dispatcher

## Requirements

- Node.js 20 or newer
- Rust stable
- Tauri v2 Linux prerequisites
- X11 tools for Xephyr testing

On Debian or Ubuntu:

```sh
sudo apt install build-essential curl wget file pkg-config libglib2.0-dev libwebkit2gtk-4.1-dev libayatana-appindicator3-dev librsvg2-dev libxdo-dev
sudo apt install xserver-xephyr xterm x11-apps
```

If you want to use `cargo tauri dev` directly:

```sh
cargo install tauri-cli --version "^2"
```

## Install

```sh
npm install
```

## Development

Start the React dev server:

```sh
npm run dev
```

Run the Tauri app with the repo-local CLI:

```sh
npm run tauri:dev
```

Or with the Cargo Tauri CLI:

```sh
cargo tauri dev
```

## Build

```sh
npm run build
npm run tauri:build
```

## Xephyr Testing

Start a nested display:

```sh
Xephyr -screen 1280x720 :1 &
```

Run WM.jsx inside Xephyr:

```sh
DISPLAY=:1 npm run tauri:dev
```

Launch native test windows inside the same display:

```sh
DISPLAY=:1 xterm
DISPLAY=:1 xclock
```

Expected MVP behavior:

- The WM.jsx top panel appears.
- New native windows are detected.
- Managed window count updates.
- Windows tile below the panel.
- The keymap overlay opens with `Mod+Slash` when the panel has focus.
- Closing a window updates the count.

## Scripts

```sh
npm run dev
npm run build
npm run tauri
npm run tauri:dev
npm run tauri:build
```

## Keymap

The MVP keymap lives in `src/config/keymap.ts`.

`Mod` currently means `event.metaKey` in React. This only works while the Tauri window has focus. Real global key support belongs in Rust X11 key grabs and is planned for a later version.

## Themes

Themes live in `src/themes/`. The active theme is exported from `src/config/index.ts`.

Default theme:

```ts
export const activeTheme = minimalBlueTheme;
```

## Roadmap

### v0.1

- X11 event loop
- React panel
- Theme config
- Keymap overlay
- Vertical tiling
- Xephyr testing

### v0.2

- Rust X11 key grabs
- Workspace hiding/showing
- Better focus model

### v0.3

- Multiple layouts
- JSON/TOML config
- Config reload
