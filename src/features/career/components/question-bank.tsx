"use client";

import { useState } from "react";
import type { InterviewQuestion } from "@/content";

/** Flash-card style practice: read the question, answer out loud, then reveal. */
export function QuestionBank({ questions }: { questions: InterviewQuestion[] }) {
  const topics = ["All", ...Array.from(new Set(questions.map((q) => q.topic)))];
  const [topic, setTopic] = useState("All");
  const list = topic === "All" ? questions : questions.filter((q) => q.topic === topic);
  return (
    <div>
      <div role="group" aria-label="Filter by topic" className="flex flex-wrap gap-2">
        {topics.map((t) => (
          <button key={t} type="button" aria-pressed={topic === t} onClick={() => setTopic(t)} className={`rounded-xl px-3 py-1.5 text-[14px] font-semibold ${topic === t ? "bg-brand text-white" : "border border-rule bg-card-2 text-muted hover:text-ink"}`}>
            {t}
          </button>
        ))}
      </div>
      <p className="mt-3 text-[15px] text-muted">Answer each one out loud before you open it. {list.length} questions.</p>
      <div className="mt-3 space-y-2">
        {list.map((q) => (
          <details key={q.q} className="group rounded-xl border border-rule bg-card-2">
            <summary className="flex cursor-pointer list-none items-start gap-3 px-4 py-3 font-semibold">
              <span className="mt-0.5 shrink-0 rounded-md bg-brand-soft px-2 py-0.5 text-[12px] font-semibold text-brand">{q.topic}</span>
              <span className="flex-1">{q.q}</span>
              <span aria-hidden className="text-muted transition-transform group-open:rotate-45">+</span>
            </summary>
            <p className="border-t border-rule px-4 py-3 text-ink/90">{q.a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
