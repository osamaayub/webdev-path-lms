"use client";

import { Icon } from "@/components/icons";
import { useSolved } from "../solved";

/** "3 of 19 solved" with a bar. Counts come from this browser. */
export function SolvedTotals({ slugs }: { slugs: string[] }) {
  const solved = useSolved();
  const n = slugs.filter((s) => solved.includes(s)).length;
  const pct = slugs.length ? Math.round((n / slugs.length) * 100) : 0;
  return (
    <div className="mt-4">
      <p className="text-[15px]"><span className="font-semibold">{n} of {slugs.length}</span> <span className="text-muted">solved in this browser</span></p>
      <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-card-2" role="progressbar" aria-label="Challenges solved" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
        <div className="h-full rounded-full bg-brand transition-[width]" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

export function SolvedMark({ slug }: { slug: string }) {
  const solved = useSolved().includes(slug);
  return solved ? (
    <span className="inline-flex items-center gap-1.5 rounded-lg bg-ok-soft px-2.5 py-1 text-[13px] font-semibold text-ok"><Icon name="check" size={14} /> Solved</span>
  ) : (
    <span className="rounded-lg border border-rule px-2.5 py-1 text-[13px] text-muted">Not solved</span>
  );
}
