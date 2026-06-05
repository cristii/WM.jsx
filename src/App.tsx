import { useEffect, useMemo, useRef, useState } from "react";
import { invoke } from "@tauri-apps/api/core";
import { activeTheme } from "./config";
import { keymap } from "./config/keymap";
import { Panel } from "./components/Panel";
import { KeymapHelp } from "./components/KeymapHelp";
import { subscribeToWMEvents } from "./lib/tauri-events";
import { installKeyboardHandler } from "./lib/keyboard";
import { calculateVerticalLayout } from "./lib/layout";
import type { NativeWindow } from "./types";

export default function App() {
  const [windows, setWindows] = useState<NativeWindow[]>([]);
  const [activeWorkspace, setActiveWorkspace] = useState(1);
  const [focusedWindow, setFocusedWindow] = useState<number | null>(null);
  const [showKeymap, setShowKeymap] = useState(false);
  const activeWorkspaceRef = useRef(activeWorkspace);
  const focusedWindowRef = useRef<number | null>(focusedWindow);

  useEffect(() => {
    activeWorkspaceRef.current = activeWorkspace;
  }, [activeWorkspace]);

  useEffect(() => {
    focusedWindowRef.current = focusedWindow;
  }, [focusedWindow]);

  useEffect(() => {
    return installKeyboardHandler(keymap, () => ({
      focusedWindowId: focusedWindowRef.current,
      onToggleKeymapHelp: () => setShowKeymap((visible) => !visible),
      onWorkspaceSelected: setActiveWorkspace
    }));
  }, []);

  useEffect(() => {
    let cleanup = () => {};

    void subscribeToWMEvents({
      onNativeWindowCreated: (payload) => {
        const workspace = payload.workspace ?? activeWorkspaceRef.current;
        setWindows((current) => {
          if (current.some((nativeWindow) => nativeWindow.windowId === payload.window_id)) return current;
          return [...current, { windowId: payload.window_id, workspace, floating: false }];
        });
        setFocusedWindow(payload.window_id);
      },
      onNativeWindowDestroyed: (payload) => {
        setWindows((current) => current.filter((nativeWindow) => nativeWindow.windowId !== payload.window_id));
        setFocusedWindow((current) => (current === payload.window_id ? null : current));
      },
      onWorkspaceChanged: setActiveWorkspace,
      onFocusChanged: setFocusedWindow,
      onError: (message) => console.error("WM error", message)
    }).then((unlisten) => {
      cleanup = unlisten;
    });

    return () => cleanup();
  }, []);

  const visibleWindows = useMemo(
    () => windows.filter((nativeWindow) => nativeWindow.workspace === activeWorkspace),
    [windows, activeWorkspace]
  );

  useEffect(() => {
    const applyLayout = () => {
      const geometries = calculateVerticalLayout(visibleWindows, activeTheme);
      for (const geometry of geometries) {
        void invoke("resize_native_window", {
          windowId: geometry.windowId,
          x: geometry.x,
          y: geometry.y,
          width: geometry.width,
          height: geometry.height
        }).catch((error) => console.error("resize_native_window failed", error));
      }
    };

    applyLayout();
    window.addEventListener("resize", applyLayout);
    return () => window.removeEventListener("resize", applyLayout);
  }, [visibleWindows]);

  return (
    <main className="wm-shell" style={{ "--bar-height": `${activeTheme.layout.barHeight}px` } as React.CSSProperties}>
      <Panel
        theme={activeTheme}
        activeWorkspace={activeWorkspace}
        windowCount={windows.length}
        onWorkspaceChange={setActiveWorkspace}
        onToggleKeymapHelp={() => setShowKeymap((visible) => !visible)}
      />
      <div className="transparent-canvas" aria-hidden="true" />
      {showKeymap && <KeymapHelp theme={activeTheme} onClose={() => setShowKeymap(false)} />}
    </main>
  );
}
