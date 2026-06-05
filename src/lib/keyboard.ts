import type { KeyBinding } from "../types";
import { runAction, type ActionContext } from "./actions";

export function normalizeShortcut(event: KeyboardEvent): string {
  const parts: string[] = [];
  if (event.metaKey) parts.push("Mod");
  if (event.shiftKey) parts.push("Shift");
  if (event.altKey) parts.push("Alt");
  if (event.ctrlKey) parts.push("Ctrl");

  let key = event.key;
  if (key === " ") key = "Space";
  if (key === "/") key = "Slash";
  if (key.length === 1) key = key.toUpperCase();

  parts.push(key);
  return parts.join("+");
}

export function installKeyboardHandler(bindings: KeyBinding[], getContext: () => ActionContext): () => void {
  const byShortcut = new Map(bindings.map((binding) => [binding.shortcut, binding]));

  const handler = (event: KeyboardEvent) => {
    const binding = byShortcut.get(normalizeShortcut(event));
    if (!binding) return;

    event.preventDefault();
    void runAction(binding.action, getContext()).catch((error) => {
      console.error("WM action failed", error);
    });
  };

  window.addEventListener("keydown", handler);
  return () => window.removeEventListener("keydown", handler);
}
