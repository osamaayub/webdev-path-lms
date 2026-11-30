import Link from "next/link";
import { Icon, type IconName } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { courseJsonLd, websiteJsonLd } from "@/config/json-ld";
import { colorFor } from "@/config/theme";
import { site } from "@/config/site";
import { allLessons, challenges, course, interviewQuestions, phases, projectFor, projects, quizzes } from "@/content";
import { stepsFor } from "@/content/steps";
import { videos, videosFor } from "@/content/videos";
import { RouteMap } from "@/features/route/route-map";
import { routeLines } from "@/features/route/to-lines";

const firstLesson = "/learn/foundations/how-the-web-works";

const features: { icon: IconName; title: string; text: string; href: string }[] = [
  { icon: "play", title: "A real course player", text: "Every week is a playlist of short lessons with a course content sidebar, ticks and a Complete and continue button.", href: firstLesson },
  { icon: "code", title: "Coding challenges", text: "Write JavaScript in the browser and let automatic tests check it. Hints first, solution after your first try.", href: "/challenges" },
  { icon: "terminal", title: "Live playground", text: "HTML, CSS and JavaScript with a live preview and console. Nothing to install.", href: "/playground" },
  { icon: "quiz", title: "Weekly quizzes", text: "Five questions close every week. Wrong answers come back with an explanation.", href: "/quizzes" },
  { icon: "kanban", title: "Graded portfolio projects", text: "Six projects with build plans, a requirements checklist, a grade out of 100 and written feedback.", href: "/projects" },
  { icon: "briefcase", title: "Career hub", text: "Resume, personal branding, job search, Upwork, companies and a 30-question interview bank.", href: "/career" },
];

const faqs = [
  { q: "Is it really free?", a: "Yes. Every lesson, challenge, quiz and project is free, and the code is open source on GitHub. You only need an account to save progress across devices." },
  { q: "I have never coded. Can I start here?", a: "Yes. Week 1 starts with how the web works and setting up your editor. Each week builds on the one before it." },
  { q: "How much time do I need?", a: `About ${course.hoursPerWeek} hours a week for ${course.totalWeeks} weeks. Lessons are short, so you can fit them around work or classes.` },
  { q: "Do I get a certificate?", a: "Yes. Pass all 24 weekly quizzes and get all six projects approved, and you can print a certificate with your name." },
  { q: "Who made the videos?", a: "Some are from the WebDev Path YouTube channel, and the rest are hand-picked free lessons from well-known teachers, credited under every video." },
];

export default function Home() {
  const lines = routeLines();
  const lessonCount = allLessons.reduce((n, l) => n + stepsFor(l).length, 0);
  const quizCount = Object.values(quizzes).reduce((n, q) => n + q.length, 0);
  const stats = [
    { value: course.totalWeeks, label: "weeks" },
    { value: lessonCount, label: "lessons" },
    { value: videos.filter((v) => v.lessonId).length, label: "videos" },
    { value: challenges.length, label: "coding challenges" },
    { value: projects.length, label: "portfolio projects" },
  ];

  return (
    <div className="relative overflow-hidden">
      <JsonLd data={[courseJsonLd, websiteJsonLd, { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }]} />
      {/* Soft glow behind the hero. */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-0 h-[720px]" style={{ background: "radial-gradient(60% 50% at 50% 0%, color-mix(in oklab, var(--brand) 22%, transparent), transparent 70%), radial-gradient(40% 40% at 85% 20%, color-mix(in oklab, var(--brand-2) 18%, transparent), transparent 70%)" }} />

      {/* Hero */}
      <section className="relative mx-auto max-w-6xl px-4 pb-16 pt-16 text-center sm:px-6 lg:pt-24">
        <span className="eyebrow"><span className="h-2 w-2 rounded-full bg-ok" aria-hidden /> Free full-stack course · open source</span>
        <h1 className="mx-auto mt-6 max-w-4xl font-display text-[clamp(2.6rem,6.5vw,5rem)] font-extrabold leading-[1.02] tracking-[-0.035em]">
          Stop collecting tutorials. <span className="text-gradient">Start shipping projects.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-ink/80">
          One clear route from your first HTML tag to your first developer job: HTML, CSS, JavaScript, React, Next.js, Node.js, databases and AI, with a real project at the end of every module.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Link href={firstLesson} className="btn-cta text-[17px]">Start learning free <Icon name="arrow" size={18} /></Link>
          <Link href="/learn" className="btn-secondary !py-[0.85rem] text-[17px]">Browse the course</Link>
        </div>
        <ul className="mx-auto mt-14 grid max-w-4xl grid-cols-2 gap-3 sm:grid-cols-5">
          {stats.map((s) => (
            <li key={s.label} className="glass px-4 py-4">
              <p className="font-display text-3xl font-extrabold tracking-tight">{s.value}</p>
              <p className="text-[14px] text-muted">{s.label}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Modules as course cards */}
      <section className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <p className="text-center text-[14px] font-semibold uppercase tracking-[0.18em] text-brand">The curriculum</p>
        <h2 className="mt-3 text-center font-display text-4xl font-bold tracking-tight sm:text-5xl">Six modules. One route.</h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-ink/75">Each module ends with a portfolio project and a gate you pass before moving on, so every skill builds on the last one.</p>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {phases.map((p) => {
            const c = colorFor(p.slug);
            const weeks = allLessons.filter((l) => l.phase.slug === p.slug);
            const vids = weeks.reduce((n, l) => n + videosFor(`${p.slug}/${l.slug}`).length, 0);
            const project = projectFor(p);
            return (
              <li key={p.slug}>
                <Link href={`/learn/${p.slug}`} className="glass group flex h-full flex-col overflow-hidden transition-transform hover:-translate-y-1">
                  <span className="relative block h-36 overflow-hidden" style={{ background: `linear-gradient(135deg, ${c.line}, color-mix(in oklab, ${c.line} 35%, var(--paper)))` }}>
                    <span aria-hidden className="absolute -bottom-6 -right-2 font-display text-[9rem] font-black leading-none text-white/15">{p.number}</span>
                    <span className="absolute left-5 top-5 rounded-full bg-black/25 px-3 py-1 text-[13px] font-semibold text-white">Module {p.number}</span>
                  </span>
                  <span className="flex flex-1 flex-col p-5">
                    <span className="font-display text-xl font-bold tracking-tight group-hover:text-brand">{p.title}</span>
                    <span className="mt-2 text-[15px] text-ink/75">{p.outcome}</span>
                    <span className="mt-auto flex flex-wrap gap-x-4 gap-y-1 pt-4 text-[13px] text-muted">
                      <span>Weeks {p.weeks[0]} to {p.weeks[1]}</span>
                      <span>{vids} videos</span>
                      {project && <span>Project: {project.title}</span>}
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Features */}
      <section className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <p className="text-center text-[14px] font-semibold uppercase tracking-[0.18em] text-brand">Learn by doing</p>
        <h2 className="mt-3 text-center font-display text-4xl font-bold tracking-tight sm:text-5xl">Everything in one place</h2>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <li key={f.title}>
              <Link href={f.href} className="glass group block h-full p-6 transition-colors hover:border-brand/40">
                <span className="icon-tile h-12 w-12"><Icon name={f.icon} size={22} /></span>
                <span className="mt-5 block font-display text-xl font-bold">{f.title}</span>
                <span className="mt-2 block text-ink/75">{f.text}</span>
                <span className="mt-4 inline-flex items-center gap-1.5 text-[15px] font-semibold text-brand">Open <Icon name="arrow" size={15} className="transition-transform group-hover:translate-x-0.5" /></span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Journey map */}
      <section id="route" className="relative mx-auto grid max-w-6xl scroll-mt-20 items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <p className="text-[14px] font-semibold uppercase tracking-[0.18em] text-brand">Your journey</p>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">24 weekly stops, drawn as a route</h2>
          <p className="mt-4 text-ink/75">Each stop fills with colour when you pass its quiz. You always know where you are and what comes next.</p>
          <ul className="mt-6 space-y-3 text-ink/85">
            <li className="flex gap-3"><Icon name="check" className="mt-0.5 shrink-0 text-ok" /> {quizCount} quiz questions checked on the server</li>
            <li className="flex gap-3"><Icon name="check" className="mt-0.5 shrink-0 text-ok" /> {interviewQuestions.length} interview questions with answers</li>
            <li className="flex gap-3"><Icon name="check" className="mt-0.5 shrink-0 text-ok" /> Progress saved to your account on every device</li>
          </ul>
        </div>
        <div className="glass p-4 sm:p-6">
          <RouteMap lines={lines} animate />
        </div>
      </section>

      {/* Instructor */}
      <section className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="glass grid gap-8 p-8 sm:p-10 md:grid-cols-[auto_1fr] md:items-center">
          <span aria-hidden className="icon-tile h-28 w-28 rounded-3xl font-display text-4xl font-black">OA</span>
          <div>
            <p className="text-[14px] font-semibold uppercase tracking-[0.18em] text-brand">Meet your instructor</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">Hi, I&apos;m {site.author.name}</h2>
            <p className="mt-3 max-w-2xl text-ink/80">
              I&apos;m a full-stack developer working with React, Next.js, Node.js and AI. I built WebDev Path as the course I wish I had when I started: one route, short lessons and real projects, free for everyone.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a href={site.youtube} target="_blank" rel="noopener noreferrer" className="btn-secondary !py-2.5"><Icon name="video" size={17} /> YouTube channel</a>
              <a href={site.author.url} target="_blank" rel="noopener noreferrer" className="btn-secondary !py-2.5"><Icon name="external" size={16} /> Portfolio</a>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="relative mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <h2 className="text-center font-display text-4xl font-bold tracking-tight">Frequently asked questions</h2>
        <div className="mt-10 space-y-3">
          {faqs.map((f) => (
            <details key={f.q} className="glass group px-5 py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                {f.q}
                <Icon name="chevron" size={18} className="shrink-0 text-muted transition-transform group-open:rotate-180" />
              </summary>
              <p className="mt-3 text-ink/80">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Final call to action */}
      <section className="relative mx-auto max-w-6xl px-4 pb-4 pt-8 sm:px-6">
        <div className="relative overflow-hidden rounded-[28px] border border-rule px-8 py-14 text-center sm:px-12" style={{ background: "radial-gradient(80% 120% at 50% 0%, color-mix(in oklab, var(--brand) 30%, var(--card)), var(--card))" }}>
          <h2 className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">Your first project starts this week.</h2>
          <p className="mx-auto mt-4 max-w-xl text-ink/80">Week 1 takes about 10 hours. You&apos;ll set up your tools and put your first page live on GitHub.</p>
          <Link href={firstLesson} className="btn-cta mt-8 text-[17px]">Start week 1 <Icon name="arrow" size={18} /></Link>
        </div>
      </section>
    </div>
  );
}
