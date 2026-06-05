import { useEffect, useState } from "react";
import type { WMTheme } from "../config";

interface StatusAreaProps {
  windowCount: number;
  theme: WMTheme;
}

export function StatusArea({ windowCount, theme }: StatusAreaProps) {
  const [time, setTime] = useState(() => new Date());

  useEffect(() => {
    const interval = window.setInterval(() => setTime(new Date()), 1000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <div className="status-area" style={{ color: theme.colors.mutedText }}>
      <span>{windowCount} windows</span>
      <span>{theme.name}</span>
      <span>vol 70%</span>
      <span>net wired</span>
      <span>bat ac</span>
      <span>{time.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</span>
    </div>
  );
}
