import type { WMTheme } from "../config/theme";

export const minimalBlueTheme: WMTheme = {
  name: "Minimal Blue",
  colors: {
    panel: "rgba(9, 20, 34, 0.88)",
    panelBorder: "rgba(117, 174, 255, 0.45)",
    text: "#eef6ff",
    mutedText: "#9db7d7",
    activeWorkspace: "#3f8cff",
    inactiveWorkspace: "rgba(255, 255, 255, 0.08)",
    accent: "#70b7ff",
    danger: "#ff6b7a"
  },
  font: {
    family: "Inter, system-ui, sans-serif",
    size: {
      small: "12px",
      normal: "14px",
      large: "18px"
    }
  },
  layout: {
    barHeight: 36,
    gap: 8,
    borderWidth: 2,
    borderRadius: 6
  },
  workspaces: ["1", "2", "3", "4", "5"]
};
