import { invoke } from "@tauri-apps/api/core";
import type { WMAction } from "../types";

export interface ActionContext {
  focusedWindowId: number | null;
  onToggleKeymapHelp: () => void;
  onWorkspaceSelected?: (workspace: number) => void;
}

export async function runAction(action: WMAction, context: ActionContext): Promise<void> {
  if (action === "toggle_keymap_help") {
    context.onToggleKeymapHelp();
    return;
  }

  if (action === "focus_next") {
    await invoke("focus_next_window");
    return;
  }

  if (action === "focus_prev") {
    await invoke("focus_prev_window");
    return;
  }

  if (action === "close_window") {
    if (context.focusedWindowId == null) return;
    await invoke("close_native_window", { windowId: context.focusedWindowId });
    return;
  }

  if (action.startsWith("switch_workspace_")) {
    const workspace = Number(action.replace("switch_workspace_", ""));
    context.onWorkspaceSelected?.(workspace);
    await invoke("switch_workspace", { workspace });
    return;
  }

  if (action === "reload_config") {
    await invoke("reload_config");
    return;
  }

  if (action === "quit_wm") {
    await invoke("quit_wm");
  }
}
