import type { Metadata } from "next";
import { pageMetadata } from "@/config/seo";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbs } from "@/config/seo";
import { Badge, HeaderCard, PageBar } from "@/components/page-parts";
import { challenges, getChallenge, getLesson, getPhase } from "@/content";
import { ChallengeRunner } from "@/features/code/components/challenge-runner";

// Every URL is prerendered by generateStaticParams, so pages are served from the CDN.
export const instant = false;

export function generateStaticParams() {
  return challenges.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/challenges/[slug]">): Promise<Metadata> {
  const ch = getChallenge((await params).slug);
  if (!ch) return {};
  return pageMetadata({ title: `Challenge: ${ch.title}`, description: ch.prompt, path: `/challenges/${ch.slug}`, image: `/og/challenge/${ch.slug}` });
}

export default async function ChallengePage({ params }: PageProps<"/challenges/[slug]">) {
  const ch = getChallenge((await params).slug);
  if (!ch) notFound();
  const index = challenges.indexOf(ch);
  const prev = challenges[index - 1];
  const next = challenges[index + 1];
  const phase = getPhase(ch.phaseSlug);
  const lesson = getLesson(ch.phaseSlug, ch.lessonSlug)?.lesson;

  return (
    <div className="mx-auto max-w-5xl">
      <JsonLd data={breadcrumbs([["Coding challenges", "/challenges"], [ch.title, `/challenges/${ch.slug}`]])} />
      <PageBar trail={[{ href: "/challenges", label: "Coding challenges" }, { label: ch.title }]} badge={<Badge>{ch.level} · about {ch.minutes} min</Badge>} />
      <HeaderCard icon="code" title={ch.title} subtitle={ch.prompt}>
        <ul className="mt-4 flex flex-wrap gap-2">
          {ch.skills.map((s) => <li key={s} className="rounded-lg border border-rule bg-card-2 px-3 py-1 text-[14px]">{s}</li>)}
        </ul>
        {phase && lesson && (
          <p className="mt-4 text-[15px] text-muted">
            Practises <Link href={`/learn/${phase.slug}/${lesson.slug}`} className="font-semibold text-brand hover:underline">week {lesson.week}: {lesson.title}</Link>
          </p>
        )}
      </HeaderCard>

      <section className="panel mt-6 p-5 sm:p-6" aria-labelledby="tests">
        <h2 id="tests" className="font-bold">What the tests check</h2>
        <ul className="mt-3 space-y-1.5 text-[15px]">
          {ch.tests.map((t) => (
            <li key={t.call} className="flex gap-2"><Icon name="check" size={16} className="mt-1 shrink-0 text-muted" /><code className="break-all">{t.label ?? t.call}</code></li>
          ))}
        </ul>
      </section>

      <div className="mt-6">
        <ChallengeRunner key={ch.slug} slug={ch.slug} starter={ch.starter} tests={ch.tests} hints={ch.hints} solution={ch.solution} nextHref={next ? `/challenges/${next.slug}` : undefined} />
      </div>

      <nav aria-label="Other challenges" className="mt-8 flex flex-wrap justify-between gap-3">
        {prev ? <Link href={`/challenges/${prev.slug}`} className="btn-secondary"><Icon name="back" size={16} /> {prev.title}</Link> : <span />}
        {next && <Link href={`/challenges/${next.slug}`} className="btn-secondary">{next.title} <Icon name="arrow" size={16} /></Link>}
      </nav>
    </div>
  );
}
