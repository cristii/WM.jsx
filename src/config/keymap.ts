import type { KeyBinding } from "../types";

// MVP keyboard handling only works while the Tauri window has focus.
// Real global shortcuts belong in Rust X11 key grabs in wm/keybinds.rs.
export const keymap: KeyBinding[] = [
  { shortcut: "Mod+Enter", action: "focus_next", description: "Focus next managed window" },
  { shortcut: "Mod+Shift+Enter", action: "focus_prev", description: "Focus previous managed window" },
  { shortcut: "Mod+Q", action: "close_window", description: "Close focused native window" },
  { shortcut: "Mod+1", action: "switch_workspace_1", description: "Switch to workspace 1" },
  { shortcut: "Mod+2", action: "switch_workspace_2", description: "Switch to workspace 2" },
  { shortcut: "Mod+3", action: "switch_workspace_3", description: "Switch to workspace 3" },
  { shortcut: "Mod+4", action: "switch_workspace_4", description: "Switch to workspace 4" },
  { shortcut: "Mod+5", action: "switch_workspace_5", description: "Switch to workspace 5" },
  { shortcut: "Mod+Slash", action: "toggle_keymap_help", description: "Toggle keymap help" },
  { shortcut: "Mod+Shift+R", action: "reload_config", description: "Reload configuration" },
  { shortcut: "Mod+Shift+E", action: "quit_wm", description: "Quit WM.jsx" }
];
