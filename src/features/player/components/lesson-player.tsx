import Link from "next/link";
import { Icon } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { absoluteUrl, breadcrumbs } from "@/config/seo";
import { site } from "@/config/site";
import { VideoPlayer } from "@/components/video-player";
import { colorFor } from "@/config/theme";
import { allLessons, getChallenge, lessonId, PASS_MARK, phases, projectFor, publicQuiz, type LessonRef } from "@/content";
import { stepHref, stepKey, stepsFor, type LessonStep } from "@/content/steps";
import { videos as allVideos } from "@/content/videos";
import { ChallengeRunner } from "@/features/code/components/challenge-runner";
import { LessonQuiz } from "@/features/quiz/components/lesson-quiz";
import { Curriculum, type CurriculumModule } from "./curriculum";
import { StepActions } from "./step-actions";

/** Every lesson of the course in order, for the sidebar and for previous / next. */
function courseOutline() {
  const flat: { lesson: LessonRef; step: LessonStep }[] = [];
  const modules: CurriculumModule[] = phases.map((p) => ({
    slug: p.slug,
    number: p.number,
    title: p.title,
    color: colorFor(p.slug).line,
    weeks: allLessons
      .filter((l) => l.phase.slug === p.slug)
      .map((l) => {
        const steps = stepsFor(l);
        for (const s of steps) flat.push({ lesson: l, step: s });
        return {
          lessonId: lessonId(l),
          week: l.week,
          title: l.title,
          steps: steps.map((s) => ({ key: stepKey(l, s), kind: s.kind, lessonId: lessonId(l), challengeSlug: s.challengeSlug, title: s.title, minutes: s.minutes, href: stepHref(l, s) })),
        };
      }),
  }));
  return { modules, flat };
}

const kindLabel: Record<LessonStep["kind"], string> = {
  overview: "Overview",
  video: "Video",
  concepts: "Reading",
  practice: "Practice",
  challenge: "Coding challenge",
  build: "Build",
  quiz: "Quiz",
};

/** The course player: course content on the left, the current lesson on the right. */
export function LessonPlayer({ lesson: l, step }: { lesson: LessonRef; step: LessonStep }) {
  const { modules, flat } = courseOutline();
  const index = flat.findIndex((x) => x.lesson === l && x.step.slug === step.slug);
  const prevItem = flat[index - 1];
  const nextItem = flat[index + 1];
  const nav = (x?: (typeof flat)[number]) => (x ? { href: stepHref(x.lesson, x.step), title: x.step.title } : null);
  const id = lessonId(l);
  const key = stepKey(l, step);
  const c = colorFor(l.phase.slug);
  const weekSteps = stepsFor(l);
  const position = weekSteps.findIndex((s) => s.slug === step.slug) + 1;

  const href = stepHref(l, step);
  const structured = [
    breadcrumbs([
      ["My course", "/learn"],
      [`Module ${l.phase.number}: ${l.phase.title}`, `/learn/${l.phase.slug}`],
      [`Week ${l.week}: ${l.title}`, `/learn/${l.phase.slug}/${l.slug}`],
      ...(step.slug ? [[step.title, href] as [string, string]] : []),
    ]),
    {
      "@context": "https://schema.org",
      "@type": "LearningResource",
      name: step.kind === "overview" ? `Week ${l.week}: ${l.title}` : step.title,
      description: l.summary,
      url: absoluteUrl(href),
      learningResourceType: kindLabel[step.kind],
      educationalLevel: "Beginner",
      timeRequired: `PT${step.minutes}M`,
      isAccessibleForFree: true,
      inLanguage: "en",
      teaches: l.objectives,
      isPartOf: { "@type": "Course", name: `${site.name} full-stack course`, url: absoluteUrl("/") },
    },
  ];

  return (
    <div className="grid min-h-[calc(100vh-4rem)] lg:grid-cols-[340px_minmax(0,1fr)]">
      <JsonLd data={structured} />
      {/* Course content: a drawer above the lesson on small screens, a sticky column on large ones. */}
      <aside className="border-b border-rule bg-sidebar lg:sticky lg:top-16 lg:h-[calc(100vh-4rem)] lg:border-b-0 lg:border-r">
        <details className="group lg:hidden">
          <summary className="flex cursor-pointer list-none items-center gap-2 px-4 py-3 font-semibold">
            <Icon name="menu" size={18} /> Course content
            <Icon name="chevron" size={16} className="ml-auto transition-transform group-open:rotate-180" />
          </summary>
          <div className="max-h-[60vh] overflow-hidden border-t border-rule">
            <Curriculum key={id} modules={modules} currentKey={key} currentLessonId={id} />
          </div>
        </details>
        <div className="hidden h-full lg:block">
          <Curriculum key={id} modules={modules} currentKey={key} currentLessonId={id} />
        </div>
      </aside>

      <article className="min-w-0 px-4 py-6 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-4xl">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-[14px] text-muted">
            <Link href="/learn" className="hover:text-ink">My course</Link>
            <Icon name="chevronRight" size={14} />
            <Link href={`/learn/${l.phase.slug}`} className="hover:text-ink">Module {l.phase.number}: {l.phase.title}</Link>
            <Icon name="chevronRight" size={14} />
            <span className="text-ink">Week {l.week}</span>
          </nav>
          <p className="mt-4 text-[13px] font-semibold uppercase tracking-wide" style={{ color: c.ink }}>
            {kindLabel[step.kind]} · Lesson {position} of {weekSteps.length}
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">{step.kind === "overview" ? `Week ${l.week}: ${l.title}` : step.title}</h1>

          <div className="mt-6 space-y-6">
            <StepBody lesson={l} step={step} color={c} nextHref={nav(nextItem)?.href} />
            <StepActions step={{ key, kind: step.kind, lessonId: id, challengeSlug: step.challengeSlug }} prev={nav(prevItem)} next={nav(nextItem)} />
          </div>
        </div>
      </article>
    </div>
  );
}

function StepBody({ lesson: l, step, color: c, nextHref }: { lesson: LessonRef; step: LessonStep; color: ReturnType<typeof colorFor>; nextHref?: string }) {
  const id = lessonId(l);
  switch (step.kind) {
    case "overview": {
      const steps = stepsFor(l);
      return (
        <>
          <p className="text-lg text-ink/85">{l.summary}</p>
          <div className="rounded-2xl p-5" style={{ background: c.soft }}>
            <h2 className="font-bold">By the end of this week you can</h2>
            <ul className="mt-2 space-y-1.5">
              {l.objectives.map((o) => (
                <li key={o} className="flex gap-3"><Icon name="check" size={18} className="mt-0.5 shrink-0" /><span className="text-ink/90">{o}</span></li>
              ))}
            </ul>
          </div>
          <section className="panel p-5">
            <h2 className="font-bold">In this week</h2>
            <ol className="mt-3 divide-y divide-rule">
              {steps.map((s, i) => (
                <li key={s.slug || "overview"}>
                  <Link href={stepHref(l, s)} className="flex items-center gap-3 py-2.5 hover:text-brand">
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-card-2 text-[13px] font-bold">{i + 1}</span>
                    <span className="min-w-0 flex-1">{s.title}</span>
                    <span className="text-[13px] text-muted">{kindLabel[s.kind]}</span>
                  </Link>
                </li>
              ))}
            </ol>
            <p className="mt-3 text-[14px] text-muted">About {Math.round(l.minutes / 60)} hours in total. Pass the quiz at the end to complete the week.</p>
          </section>
        </>
      );
    }
    case "video": {
      const video = allVideos.find((v) => v.id === step.videoId);
      if (!video) return null;
      const first = step.slug === "video";
      return (
        <>
          <VideoPlayer
            id={video.id}
            title={video.title}
            provider={video.provider}
            credit={video.creator ? <>Free lesson by <a href={`https://www.youtube.com/watch?v=${video.id}`} target="_blank" rel="noopener noreferrer" className="font-semibold text-ink hover:underline">{video.creator}</a> on YouTube</> : "WebDev Path video lesson"}
          />
          {first && (
            <section className="panel p-5">
              <h2 className="font-bold">Watch for these ideas</h2>
              <ul className="mt-2 list-disc space-y-1.5 pl-5 text-ink/85">{l.learn.map((i) => <li key={i}>{i}</li>)}</ul>
            </section>
          )}
        </>
      );
    }
    case "concepts":
      return (
        <>
          <section className="panel p-5">
            <h2 className="font-bold">What to learn</h2>
            <ul className="mt-2 list-disc space-y-1.5 pl-5 text-ink/85">{l.learn.map((i) => <li key={i}>{i}</li>)}</ul>
          </section>
          <section className="panel p-5">
            <h2 className="font-bold">Read or watch</h2>
            <ul className="mt-2 space-y-2">
              {l.resources.map((r) => (
                <li key={r.url}>
                  <a href={r.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-semibold text-brand hover:underline">
                    {r.title} <Icon name="external" size={14} /><span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </>
      );
    case "practice":
      return (
        <section className="panel p-5">
          <h2 className="font-bold">Do these yourself</h2>
          <ol className="mt-2 list-decimal space-y-1.5 pl-5 text-ink/85">{l.practice.map((i) => <li key={i}>{i}</li>)}</ol>
          <p className="mt-4 text-[15px] text-muted">
            Try ideas in the <Link href="/playground" className="font-semibold text-brand hover:underline">playground</Link> with no setup, then move them into your own project.
          </p>
        </section>
      );
    case "challenge": {
      const ch = step.challengeSlug ? getChallenge(step.challengeSlug) : undefined;
      if (!ch) return null;
      return (
        <>
          <section className="panel p-5">
            <p className="text-ink/90">{ch.prompt}</p>
            <ul className="mt-3 flex flex-wrap gap-2">{ch.skills.map((s) => <li key={s} className="rounded-lg border border-rule bg-card-2 px-3 py-1 text-[14px]">{s}</li>)}</ul>
            <h2 className="mt-4 font-semibold">What the tests check</h2>
            <ul className="mt-2 space-y-1 text-[15px]">
              {ch.tests.map((t) => <li key={t.call} className="flex gap-2"><Icon name="check" size={16} className="mt-1 shrink-0 text-muted" /><code className="break-all">{t.label ?? t.call}</code></li>)}
            </ul>
          </section>
          <ChallengeRunner key={ch.slug} slug={ch.slug} starter={ch.starter} tests={ch.tests} hints={ch.hints} solution={ch.solution} />
        </>
      );
    }
    case "build": {
      const project = projectFor(l.phase);
      const lastWeek = l.week === l.phase.weeks[1];
      return (
        <>
          <p className="rounded-2xl border border-rule bg-card-2 p-5 text-ink/90">{l.build}</p>
          {project && (
            <Link href={`/projects/${project.slug}`} className="flex items-center gap-3 rounded-2xl border border-brand/40 bg-brand-soft p-4 font-semibold hover:border-brand">
              <Icon name="kanban" className="text-brand" />
              <span className="flex-1">{lastWeek ? "This module ends with" : "Coming up in this module"}: Project {project.number}, {project.title}</span>
              <Icon name="arrow" size={16} />
            </Link>
          )}
          {l.phase.slug === "ai-and-careers" && (
            <Link href="/career" className="flex items-center gap-3 rounded-2xl border border-rule bg-card-2 p-4 font-semibold hover:border-brand/50">
              <Icon name="briefcase" className="text-brand" />
              <span className="flex-1">Career hub: resume, personal branding, job search, companies, Upwork and interview prep</span>
              <Icon name="arrow" size={16} />
            </Link>
          )}
        </>
      );
    }
    case "quiz":
      return (
        <section id="quiz" aria-label="Weekly quiz" className="panel p-5 sm:p-7">
          <LessonQuiz lessonId={id} questions={publicQuiz(id)} passPercent={Math.round(PASS_MARK * 100)} color={c.line} nextHref={nextHref} nextLabel="next lesson" />
        </section>
      );
  }
}
