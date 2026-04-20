"use client";

import { useEffect, useMemo, useState } from "react";

type TimerBadgeProps = {
  createdAt: string;
};

export function TimerBadge({ createdAt }: TimerBadgeProps) {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000 * 30);
    return () => clearInterval(id);
  }, []);

  const minutes = useMemo(() => {
    const created = new Date(createdAt).getTime();
    if (Number.isNaN(created)) {
      return 0;
    }
    return Math.max(0, Math.floor((now - created) / 60000));
  }, [createdAt, now]);

  const isUrgent = minutes >= 15;

  return (
    <span
      className={
        isUrgent
          ? "rounded-full bg-[var(--status-urgent)]/20 px-2 py-1 text-xs font-semibold text-red-300"
          : "rounded-full bg-white/10 px-2 py-1 text-xs font-semibold text-slate-200"
      }
    >
      {minutes}m
    </span>
  );
}
