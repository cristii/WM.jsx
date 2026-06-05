import type { WMTheme } from "../config";
import { WorkspaceSwitcher } from "./WorkspaceSwitcher";
import { StatusArea } from "./StatusArea";

interface PanelProps {
  theme: WMTheme;
  activeWorkspace: number;
  windowCount: number;
  onWorkspaceChange: (workspace: number) => void;
  onToggleKeymapHelp: () => void;
}

export function Panel({ theme, activeWorkspace, windowCount, onWorkspaceChange, onToggleKeymapHelp }: PanelProps) {
  return (
    <header
      className="panel"
      style={{
        height: theme.layout.barHeight,
        background: theme.colors.panel,
        borderColor: theme.colors.panelBorder,
        color: theme.colors.text,
        fontFamily: theme.font.family,
        fontSize: theme.font.size.normal
      }}
    >
      <WorkspaceSwitcher theme={theme} activeWorkspace={activeWorkspace} onWorkspaceChange={onWorkspaceChange} />
      <button className="keymap-toggle" style={{ color: theme.colors.text }} onClick={onToggleKeymapHelp}>
        Keymap
      </button>
      <StatusArea windowCount={windowCount} theme={theme} />
    </header>
  );
}
