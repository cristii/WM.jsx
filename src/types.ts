export interface NativeWindow {
  windowId: number;
  workspace: number;
  floating: boolean;
}

export interface WindowPayload {
  window_id: number;
  event_type: "CREATE" | "DESTROY" | "FOCUS";
  workspace?: number;
}

export type WMAction =
  | "focus_next"
  | "focus_prev"
  | "close_window"
  | "switch_workspace_1"
  | "switch_workspace_2"
  | "switch_workspace_3"
  | "switch_workspace_4"
  | "switch_workspace_5"
  | "reload_config"
  | "quit_wm"
  | "toggle_keymap_help";

export interface KeyBinding {
  shortcut: string;
  action: WMAction;
  description: string;
}
