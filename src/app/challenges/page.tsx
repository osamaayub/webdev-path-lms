import type { Metadata } from "next";
import { pageMetadata } from "@/config/seo";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { Badge, HeaderCard, PageBar } from "@/components/page-parts";
import { colorFor } from "@/config/theme";
import { challenges, challengesFor, getLesson, phases } from "@/content";
import { SolvedMark, SolvedTotals } from "@/features/code/components/solved-marks";

export const metadata: Metadata = pageMetadata({
  title: "Coding challenges",
  description: "Write real JavaScript in the browser and get instant feedback from automatic tests. Challenges for every module, from if/else to interview questions.",
  path: "/challenges",
});

export default function ChallengesPage() {
  return (
    <div className="mx-auto max-w-6xl">
      <PageBar trail={[{ href: "/learn", label: "My course" }, { label: "Coding challenges" }]} badge={<Badge>{challenges.length} challenges · auto-checked</Badge>} />
      <HeaderCard icon="code" title="Coding challenges" subtitle="Reading about code isn't the same as writing it. Each challenge gives you a small task, an editor and tests that check your answer the moment you press Run. Hints unlock one at a time, and the solution unlocks after your first try.">
        <SolvedTotals slugs={challenges.map((c) => c.slug)} />
        <p className="mt-3 text-[15px] text-muted">
          Want to experiment freely? Open the <Link href="/playground" className="font-semibold text-brand hover:underline">playground</Link>.
        </p>
      </HeaderCard>
      <div className="mt-6 space-y-6">
        {phases.map((p) => {
          const list = challengesFor(p.slug);
          if (!list.length) return null;
          const c = colorFor(p.slug);
          return (
            <section key={p.slug} className="panel p-5 sm:p-6" aria-labelledby={`c-${p.slug}`}>
              <h2 id={`c-${p.slug}`} className="flex items-center gap-3 font-bold">
                <span aria-hidden className="h-5 w-1.5 rounded-full" style={{ background: c.line }} />
                Module {p.number}: {p.title}
              </h2>
              <ul className="mt-3 divide-y divide-rule">
                {list.map((ch) => {
                  const week = getLesson(p.slug, ch.lessonSlug)?.lesson.week;
                  return (
                    <li key={ch.slug}>
                      <Link href={`/challenges/${ch.slug}`} className="flex flex-wrap items-center gap-3 py-3 hover:text-brand">
                        <Icon name="code" size={18} className="text-muted" />
                        <span className="min-w-0 flex-1">
                          <span className="block font-medium">{ch.title}</span>
                          <span className="block text-[14px] text-muted">{week ? `Week ${week} · ` : ""}{ch.level} · about {ch.minutes} min · {ch.skills.join(", ")}</span>
                        </span>
                        <SolvedMark slug={ch.slug} />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}
