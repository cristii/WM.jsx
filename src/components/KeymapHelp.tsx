import type { WMTheme } from "../config";
import { keymap } from "../config/keymap";

interface KeymapHelpProps {
  theme: WMTheme;
  onClose: () => void;
}

export function KeymapHelp({ theme, onClose }: KeymapHelpProps) {
  return (
    <div className="keymap-backdrop" onClick={onClose}>
      <section
        className="keymap-help"
        style={{
          background: theme.colors.panel,
          borderColor: theme.colors.panelBorder,
          color: theme.colors.text
        }}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="keymap-heading">
          <h2>Keymap</h2>
          <button style={{ color: theme.colors.text }} onClick={onClose} aria-label="Close keymap help">
            Esc
          </button>
        </div>
        <div className="keymap-table">
          {keymap.map((binding) => (
            <div className="keymap-row" key={binding.shortcut}>
              <kbd>{binding.shortcut}</kbd>
              <strong>{binding.action}</strong>
              <span style={{ color: theme.colors.mutedText }}>{binding.description}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
