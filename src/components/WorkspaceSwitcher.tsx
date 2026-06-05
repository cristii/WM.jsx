import { invoke } from "@tauri-apps/api/core";
import type { WMTheme } from "../config";

interface WorkspaceSwitcherProps {
  theme: WMTheme;
  activeWorkspace: number;
  onWorkspaceChange: (workspace: number) => void;
}

export function WorkspaceSwitcher({ theme, activeWorkspace, onWorkspaceChange }: WorkspaceSwitcherProps) {
  const selectWorkspace = async (workspace: number) => {
    onWorkspaceChange(workspace);
    await invoke("switch_workspace", { workspace });
  };

  return (
    <div className="workspace-switcher" aria-label="Workspaces">
      {theme.workspaces.map((label, index) => {
        const workspace = index + 1;
        const active = workspace === activeWorkspace;

        return (
          <button
            key={label}
            className="workspace-button"
            style={{
              background: active ? theme.colors.activeWorkspace : theme.colors.inactiveWorkspace,
              color: active ? "#ffffff" : theme.colors.text
            }}
            onClick={() => void selectWorkspace(workspace)}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}
