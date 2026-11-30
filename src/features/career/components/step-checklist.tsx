"use client";

import { useSyncExternalStore } from "react";

// Ticks are kept in this browser, one key per guide.
const key = (guide: string) => `wdp:career:${guide}`;
const listeners = new Set<() => void>();
const cache = new Map<string, readonly string[]>();
const EMPTY: readonly string[] = [];

function read(guide: string): readonly string[] {
  const hit = cache.get(guide);
  if (hit) return hit;
  let value: readonly string[] = [];
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(key(guide)) ?? "[]");
    if (Array.isArray(parsed)) value = parsed.filter((x): x is string => typeof x === "string");
  } catch {
    // Storage blocked: start empty.
  }
  cache.set(guide, value);
  return value;
}

function toggle(guide: string, item: string) {
  const current = read(guide);
  const next = current.includes(item) ? current.filter((x) => x !== item) : [...current, item];
  cache.set(guide, next);
  try {
    localStorage.setItem(key(guide), JSON.stringify(next));
  } catch {
    // Kept for this visit only.
  }
  listeners.forEach((l) => l());
}

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

const useTicks = (guide: string) => useSyncExternalStore(subscribe, () => read(guide), () => EMPTY);

export function StepChecklist({ guide, items }: { guide: string; items: string[] }) {
  const ticks = useTicks(guide);
  return (
    <ul className="mt-3 space-y-2">
      {items.map((item) => (
        <li key={item}>
          <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-rule bg-card-2 px-3 py-2.5 hover:border-brand/40">
            <input type="checkbox" checked={ticks.includes(item)} onChange={() => toggle(guide, item)} className="mt-1 h-4 w-4 shrink-0 accent-[var(--brand)]" />
            <span className={ticks.includes(item) ? "text-muted line-through" : ""}>{item}</span>
          </label>
        </li>
      ))}
    </ul>
  );
}

/** "7 of 16 done" for a whole guide. */
export function GuideProgress({ guide, total }: { guide: string; total: number }) {
  const done = useTicks(guide).length;
  const pct = total ? Math.min(100, Math.round((done / total) * 100)) : 0;
  return (
    <div className="mt-4">
      <p className="text-[15px]"><span className="font-semibold">{Math.min(done, total)} of {total}</span> <span className="text-muted">checklist items done</span></p>
      <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-card-2" role="progressbar" aria-label="Checklist progress" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
        <div className="h-full rounded-full bg-brand transition-[width]" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
