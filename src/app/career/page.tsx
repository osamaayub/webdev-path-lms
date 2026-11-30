import type { Metadata } from "next";
import { pageMetadata } from "@/config/seo";
import { Badge, HeaderCard, PageBar, RowLink } from "@/components/page-parts";
import { careerGuides, companies, interviewQuestions } from "@/content";
import { GuideProgress } from "@/features/career/components/step-checklist";

export const metadata: Metadata = pageMetadata({
  title: "Career hub",
  description: "Go from finished projects to paid work: an ATS-friendly resume, personal branding, a job search system, companies to apply to, Upwork freelancing and interview preparation.",
  path: "/career",
});

export default function CareerPage() {
  return (
    <div className="mx-auto max-w-5xl">
      <PageBar trail={[{ href: "/learn", label: "My course" }, { label: "Career hub" }]} badge={<Badge>{careerGuides.length} guides · {interviewQuestions.length} interview questions</Badge>} />
      <HeaderCard icon="briefcase" title="Career hub" subtitle="Skills get you interviews only when people can see them. Work through these guides alongside module 6: each one has steps with a checklist that saves as you tick, copy-ready templates and links.">
        <p className="mt-3 text-[15px] text-muted">Suggested order: resume, personal branding, job search and Upwork side by side, then interview prep once replies start coming in.</p>
      </HeaderCard>
      <ul className="mt-6 space-y-3">
        {careerGuides.map((g) => (
          <li key={g.slug} className="panel p-4 sm:p-5">
            <ul><RowLink href={`/career/${g.slug}`} icon={g.icon} title={g.title} meta={g.summary} action="Open guide" /></ul>
            <GuideProgress guide={g.slug} total={g.steps.reduce((n, s) => n + s.checklist.length, 0)} />
          </li>
        ))}
        <li className="panel p-4 sm:p-5">
          <ul><RowLink href="/career/companies" icon="building" title="Companies and job boards" meta={`${companies.length} places to find remote, Pakistan-based and freelance work, with what each one is good for.`} action="Browse" /></ul>
        </li>
      </ul>
    </div>
  );
}
