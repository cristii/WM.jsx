# Xephyr Testing

Install nested X11 tools:

```sh
sudo apt install xserver-xephyr xterm x11-apps
```

Start a nested display:

```sh
Xephyr -screen 1280x720 :1 &
```

Run WM.jsx inside the nested display:

```sh
DISPLAY=:1 cargo tauri dev
```

Launch native test windows inside the same nested display:

```sh
DISPLAY=:1 xterm
DISPLAY=:1 xclock
```

Expected MVP behavior:

- WM.jsx top panel appears.
- New native windows are detected.
- Managed window count updates.
- Windows tile below the panel.
- Keymap overlay opens with Mod+Slash when the panel has focus.
- Closing a managed window updates the count.

Do not test WM.jsx as your main host session yet. It intentionally lacks production window manager behavior such as robust focus policy, workspace hiding, global key grabs, and session recovery.
