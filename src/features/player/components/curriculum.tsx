"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Icon, type IconName } from "@/components/icons";
import { useStepDone, type StepRef } from "../step-progress";

export type CurriculumStep = StepRef & { title: string; minutes: number; href: string };
export type CurriculumWeek = { lessonId: string; week: number; title: string; steps: CurriculumStep[] };
export type CurriculumModule = { slug: string; number: number; title: string; color: string; weeks: CurriculumWeek[] };

const kindIcon: Record<string, IconName> = {
  overview: "book",
  video: "play",
  concepts: "book",
  practice: "kanban",
  challenge: "code",
  build: "rocket",
  quiz: "quiz",
};

const fmt = (m: number) => (m >= 60 ? `${Math.floor(m / 60)}h${m % 60 ? ` ${m % 60}m` : ""}` : `${m} min`);

/** Course content sidebar: modules, weeks and their lessons with ticks, like a video course player. */
export function Curriculum({ modules, currentKey, currentLessonId }: { modules: CurriculumModule[]; currentKey: string; currentLessonId: string }) {
  const isDone = useStepDone();
  const all = modules.flatMap((m) => m.weeks.flatMap((w) => w.steps));
  const doneCount = all.filter(isDone).length;
  const pct = all.length ? Math.round((doneCount / all.length) * 100) : 0;
  const [openWeeks, setOpenWeeks] = useState<Record<string, boolean>>({ [currentLessonId]: true });
  const list = useRef<HTMLDivElement>(null);

  // Keep the current lesson in view when the list is longer than the screen.
  useEffect(() => {
    const box = list.current;
    const el = box?.querySelector<HTMLElement>('[aria-current="page"]');
    if (box && el) box.scrollTop = el.offsetTop - box.clientHeight / 2;
  }, [currentKey]);

  return (
    <nav aria-label="Course content" className="flex h-full flex-col">
      <div className="border-b border-rule px-4 py-4">
        <p className="font-bold">Course content</p>
        <p className="mt-1 text-[13px] text-muted">{doneCount} of {all.length} lessons done · {pct}%</p>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-card-2" role="progressbar" aria-label="Course progress" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
          <div className="h-full rounded-full bg-brand transition-[width]" style={{ width: `${pct}%` }} />
        </div>
      </div>
      <div ref={list} className="relative min-h-0 flex-1 space-y-4 overflow-y-auto p-3">
        {modules.map((m) => (
          <section key={m.slug} aria-labelledby={`cm-${m.slug}`}>
            <h3 id={`cm-${m.slug}`} className="flex items-center gap-2 px-2 text-[12px] font-bold uppercase tracking-wide text-muted">
              <span aria-hidden className="h-3 w-1 rounded-full" style={{ background: m.color }} />
              Module {m.number}: {m.title}
            </h3>
            <ul className="mt-1.5 space-y-1">
              {m.weeks.map((w) => {
                const open = openWeeks[w.lessonId] ?? false;
                const weekDone = w.steps.filter(isDone).length;
                const id = `cw-${w.lessonId.replace(/\W/g, "-")}`;
                return (
                  <li key={w.lessonId} className={`rounded-xl border ${w.lessonId === currentLessonId ? "border-brand/40 bg-card-2" : "border-transparent"}`}>
                    <button
                      type="button"
                      aria-expanded={open}
                      aria-controls={id}
                      onClick={() => setOpenWeeks((o) => ({ ...o, [w.lessonId]: !open }))}
                      className="flex w-full items-start gap-2 rounded-xl px-2.5 py-2 text-left hover:bg-card-2"
                    >
                      <Icon name="chevronRight" size={15} className={`mt-0.5 shrink-0 text-muted transition-transform ${open ? "rotate-90" : ""}`} />
                      <span className="min-w-0 flex-1">
                        <span className="block text-[14px] font-semibold leading-snug">Week {w.week}: {w.title}</span>
                        <span className="block text-[12px] text-muted">{weekDone}/{w.steps.length} lessons</span>
                      </span>
                      {weekDone === w.steps.length && <Icon name="check" size={16} className="mt-0.5 shrink-0 text-ok" />}
                    </button>
                    {open && (
                      <ol id={id} className="space-y-0.5 px-1.5 pb-2">
                        {w.steps.map((s) => {
                          const current = s.key === currentKey;
                          const done = isDone(s);
                          return (
                            <li key={s.key}>
                              <Link
                                href={s.href}
                                aria-current={current ? "page" : undefined}
                                className={`flex items-start gap-2.5 rounded-lg px-2.5 py-2 text-[13px] ${current ? "bg-brand-soft font-semibold text-ink" : "text-muted hover:bg-card hover:text-ink"}`}
                              >
                                {done ? (
                                  <span className="mt-px grid h-[18px] w-[18px] shrink-0 place-items-center rounded-full bg-ok text-white"><Icon name="check" size={12} /></span>
                                ) : (
                                  <Icon name={kindIcon[s.kind] ?? "book"} size={16} className="mt-px shrink-0" />
                                )}
                                <span className="min-w-0 flex-1 leading-snug">{s.title}</span>
                                <span className="shrink-0 text-[12px] text-muted">{fmt(s.minutes)}</span>
                                <span className="sr-only">{done ? ", done" : ""}</span>
                              </Link>
                            </li>
                          );
                        })}
                      </ol>
                    )}
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </nav>
  );
}
