# WM.jsx Development Setup

WM.jsx is a Tauri v2, React, TypeScript, and Rust prototype for an X11-only Linux window manager.

## Prerequisites

- Node.js 20 or newer
- Rust stable
- Linux development packages required by Tauri v2
- X11 development libraries

On Debian or Ubuntu, start with:

```sh
sudo apt install build-essential curl wget file pkg-config libglib2.0-dev libwebkit2gtk-4.1-dev libayatana-appindicator3-dev librsvg2-dev libxdo-dev
```

## Install

```sh
npm install
```

## Run The React Dev Server

```sh
npm run dev
```

## Run The Tauri App

```sh
cargo tauri dev
```

If `cargo tauri dev` reports `no such command: tauri`, install the Cargo CLI with:

```sh
cargo install tauri-cli --version "^2"
```

You can also use the repo-local npm script:

```sh
npm run tauri:dev
```

For window-manager testing, prefer Xephyr. Do not run WM.jsx as your primary host window manager yet.
