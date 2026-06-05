export interface WMTheme {
  name: string;
  colors: {
    panel: string;
    panelBorder: string;
    text: string;
    mutedText: string;
    activeWorkspace: string;
    inactiveWorkspace: string;
    accent: string;
    danger: string;
  };
  font: {
    family: string;
    size: {
      small: string;
      normal: string;
      large: string;
    };
  };
  layout: {
    barHeight: number;
    gap: number;
    borderWidth: number;
    borderRadius: number;
  };
  workspaces: string[];
}
