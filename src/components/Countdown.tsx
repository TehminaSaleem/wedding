"use client";

import { useEffect, useState } from "react";
import { weddingDateISO } from "@/lib/config";

function getRemaining() {
  const total = Math.max(
    0,
    new Date(weddingDateISO).getTime() - Date.now()
  );
  const days = Math.floor(total / (1000 * 60 * 60 * 24));
  const hours = Math.floor((total / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((total / (1000 * 60)) % 60);
  const seconds = Math.floor((total / 1000) % 60);
  return { days, hours, minutes, seconds };
}

export default function Countdown() {
  const [time, setTime] = useState<ReturnType<typeof getRemaining> | null>(
    null
  );

  useEffect(() => {
    setTime(getRemaining());
    const id = setInterval(() => setTime(getRemaining()), 1000);
    return () => clearInterval(id);
  }, []);

  const units: { label: string; value: number }[] = [
    { label: "Days", value: time?.days ?? 0 },
    { label: "Hours", value: time?.hours ?? 0 },
    { label: "Minutes", value: time?.minutes ?? 0 },
    { label: "Seconds", value: time?.seconds ?? 0 },
  ];

  return (
    <div
      className="inline-flex items-stretch border border-sage-soft/60 bg-paper-soft/50 shadow-sage corners"
      aria-label="Countdown to the wedding"
      suppressHydrationWarning
    >
      {units.map((u, i) => (
        <div
          key={u.label}
          className={`flex flex-col items-center justify-center px-6 py-8 md:px-10 ${
            i < units.length - 1 ? "border-r border-sage-soft/30" : ""
          }`}
        >
          <span
            className="font-display text-4xl md:text-6xl text-ink tabular-nums"
            suppressHydrationWarning
          >
            {time ? String(u.value).padStart(2, "0") : "00"}
          </span>
          <span className="eyebrow mt-3">{u.label}</span>
        </div>
      ))}
    </div>
  );
}
