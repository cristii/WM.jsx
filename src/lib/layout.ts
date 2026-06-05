import type { WMTheme } from "../config";
import type { NativeWindow } from "../types";

export interface NativeWindowGeometry {
  windowId: number;
  x: number;
  y: number;
  width: number;
  height: number;
}

export function calculateVerticalLayout(
  windows: NativeWindow[],
  theme: WMTheme,
  screenWidth = window.innerWidth,
  screenHeight = window.innerHeight
): NativeWindowGeometry[] {
  const tiled = windows.filter((nativeWindow) => !nativeWindow.floating);
  if (tiled.length === 0) return [];

  const gap = theme.layout.gap;
  const y = theme.layout.barHeight + gap;
  const availableWidth = Math.max(1, screenWidth - gap * (tiled.length + 1));
  const availableHeight = Math.max(1, screenHeight - theme.layout.barHeight - gap * 2);
  const cellWidth = Math.max(1, Math.floor(availableWidth / tiled.length));

  return tiled.map((nativeWindow, index) => ({
    windowId: nativeWindow.windowId,
    x: gap + index * (cellWidth + gap),
    y,
    width: index === tiled.length - 1 ? Math.max(1, screenWidth - gap - (gap + index * (cellWidth + gap))) : cellWidth,
    height: availableHeight
  }));
}
