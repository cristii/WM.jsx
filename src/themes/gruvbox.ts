import type { WMTheme } from "../config/theme";

export const gruvboxTheme: WMTheme = {
  name: "Gruvbox",
  colors: {
    panel: "rgba(40, 40, 40, 0.92)",
    panelBorder: "rgba(250, 189, 47, 0.5)",
    text: "#fbf1c7",
    mutedText: "#bdae93",
    activeWorkspace: "#fabd2f",
    inactiveWorkspace: "rgba(251, 241, 199, 0.1)",
    accent: "#8ec07c",
    danger: "#fb4934"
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
