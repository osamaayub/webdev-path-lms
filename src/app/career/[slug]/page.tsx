import type { Metadata } from "next";
import { pageMetadata } from "@/config/seo";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbs } from "@/config/seo";
import { Badge, HeaderCard, PageBar } from "@/components/page-parts";
import { careerGuides, challenges, getCareerGuide, interviewQuestions } from "@/content";
import { CopyButton } from "@/features/career/components/copy-button";
import { QuestionBank } from "@/features/career/components/question-bank";
import { GuideProgress, StepChecklist } from "@/features/career/components/step-checklist";

// Every URL is prerendered by generateStaticParams, so pages are served from the CDN.
export const instant = false;

export function generateStaticParams() {
  return careerGuides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: PageProps<"/career/[slug]">): Promise<Metadata> {
  const g = getCareerGuide((await params).slug);
  if (!g) return {};
  return pageMetadata({ title: g.title, description: g.summary, path: `/career/${g.slug}`, type: "article", image: `/og/career/${g.slug}` });
}

export default async function CareerGuidePage({ params }: PageProps<"/career/[slug]">) {
  const g = getCareerGuide((await params).slug);
  if (!g) notFound();
  const index = careerGuides.indexOf(g);
  const next = careerGuides[index + 1];
  const total = g.steps.reduce((n, s) => n + s.checklist.length, 0);
  const interviewChallenges = challenges.filter((c) => c.lessonSlug === "job-ready");

  return (
    <div className="mx-auto max-w-5xl">
      <JsonLd data={breadcrumbs([["Career hub", "/career"], [g.title, `/career/${g.slug}`]])} />
      <PageBar trail={[{ href: "/career", label: "Career hub" }, { label: g.title }]} badge={<Badge>{g.steps.length} steps · {g.templates.length} templates</Badge>} />
      <HeaderCard icon={g.icon} title={g.title} subtitle={g.summary}>
        <p className="mt-3 rounded-xl bg-brand-soft px-4 py-2.5 text-[15px]"><span className="font-semibold">You&apos;ll finish with:</span> {g.outcome}</p>
        <GuideProgress guide={g.slug} total={total} />
      </HeaderCard>

      <ol className="mt-6 space-y-4">
        {g.steps.map((s, i) => (
          <li key={s.title} className="panel p-5 sm:p-6">
            <h2 className="flex items-center gap-3 text-lg font-bold">
              <span className="icon-tile h-8 w-8 shrink-0 text-[15px]">{i + 1}</span>
              {s.title}
            </h2>
            <p className="mt-2 text-ink/85">{s.body}</p>
            <StepChecklist guide={g.slug} items={s.checklist} />
          </li>
        ))}
      </ol>

      {g.slug === "interview-prep" && (
        <section className="panel mt-6 p-5 sm:p-6" aria-labelledby="bank">
          <h2 id="bank" className="text-xl font-bold">Question bank</h2>
          <div className="mt-3"><QuestionBank questions={interviewQuestions} /></div>
          <h3 className="mt-6 font-bold">Live coding practice</h3>
          <ul className="mt-2 flex flex-wrap gap-2">
            {interviewChallenges.map((c) => (
              <li key={c.slug}><Link href={`/challenges/${c.slug}`} className="btn-secondary !py-2"><Icon name="code" size={16} /> {c.title}</Link></li>
            ))}
            <li><Link href="/challenges" className="btn-secondary !py-2">All challenges <Icon name="arrow" size={16} /></Link></li>
          </ul>
        </section>
      )}

      {g.templates.length > 0 && (
        <section className="mt-6" aria-labelledby="templates">
          <h2 id="templates" className="text-xl font-bold">Templates</h2>
          <p className="mt-1 text-muted">Copy one, then replace everything in [brackets]. Make it sound like you.</p>
          <div className="mt-3 space-y-4">
            {g.templates.map((t) => (
              <article key={t.title} className="panel p-5">
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="flex-1 font-bold">{t.title}</h3>
                  <CopyButton text={t.text} />
                </div>
                {t.note && <p className="mt-1 text-[14px] text-muted">{t.note}</p>}
                <pre className="mt-3 overflow-auto whitespace-pre-wrap rounded-xl border border-rule bg-card-2 p-4 text-[14px] leading-6">{t.text}</pre>
              </article>
            ))}
          </div>
        </section>
      )}

      <section className="panel mt-6 p-5 sm:p-6" aria-labelledby="links">
        <h2 id="links" className="font-bold">Further reading</h2>
        <ul className="mt-2 space-y-2">
          {g.resources.map((r) => (
            <li key={r.url}>
              <a href={r.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-semibold text-brand hover:underline">
                {r.title} <Icon name="external" size={14} /><span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <nav aria-label="Next guide" className="mt-8 flex justify-end">
        {next ? <Link href={`/career/${next.slug}`} className="btn-primary">Next: {next.title} <Icon name="arrow" size={16} /></Link> : <Link href="/career/companies" className="btn-primary">Companies to apply to <Icon name="arrow" size={16} /></Link>}
      </nav>
    </div>
  );
}
