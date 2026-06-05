import { listen, type UnlistenFn } from "@tauri-apps/api/event";
import type { WindowPayload } from "../types";

export interface WMEventHandlers {
  onNativeWindowCreated?: (payload: WindowPayload) => void;
  onNativeWindowDestroyed?: (payload: WindowPayload) => void;
  onWorkspaceChanged?: (workspace: number) => void;
  onFocusChanged?: (windowId: number | null) => void;
  onError?: (message: string) => void;
}

export async function subscribeToWMEvents(handlers: WMEventHandlers): Promise<UnlistenFn> {
  const unlisteners = await Promise.all([
    listen<WindowPayload>("native-window-created", (event) => handlers.onNativeWindowCreated?.(event.payload)),
    listen<WindowPayload>("native-window-destroyed", (event) => handlers.onNativeWindowDestroyed?.(event.payload)),
    listen<number>("workspace-changed", (event) => handlers.onWorkspaceChanged?.(event.payload)),
    listen<number | null>("focus-changed", (event) => handlers.onFocusChanged?.(event.payload)),
    listen<string>("wm-error", (event) => handlers.onError?.(event.payload))
  ]);

  return () => unlisteners.forEach((unlisten) => unlisten());
}
