import type { Metadata } from "next";
import { pageMetadata } from "@/config/seo";
import { Icon } from "@/components/icons";
import { Badge, HeaderCard, PageBar } from "@/components/page-parts";
import { companies, type Company } from "@/content";

export const metadata: Metadata = pageMetadata({
  title: "Companies and job boards",
  description: "Remote job boards, freelance platforms, Pakistan-based software companies and remote-first companies to add to your job search list.",
  path: "/career/companies",
});

const order: Company["kind"][] = ["Remote job board", "Freelance platform", "Pakistan product & software", "Remote-first company"];

export default function CompaniesPage() {
  return (
    <div className="mx-auto max-w-5xl">
      <PageBar trail={[{ href: "/career", label: "Career hub" }, { label: "Companies" }]} badge={<Badge>{companies.length} places to apply</Badge>} />
      <HeaderCard icon="building" title="Companies and job boards" subtitle="A starting list for your tracker. Openings change every week, so check each careers page, set alerts, and add companies you discover along the way. Aim for 40 targets." />
      <div className="mt-6 space-y-6">
        {order.map((kind) => (
          <section key={kind} className="panel p-5 sm:p-6" aria-labelledby={`k-${kind}`}>
            <h2 id={`k-${kind}`} className="text-lg font-bold">{kind}s</h2>
            <ul className="mt-3 grid gap-3 sm:grid-cols-2">
              {companies.filter((c) => c.kind === kind).map((c) => (
                <li key={c.name}>
                  <a href={c.url} target="_blank" rel="noopener noreferrer" className="flex h-full flex-col rounded-2xl border border-rule bg-card-2 p-4 transition-colors hover:border-brand/50">
                    <span className="flex items-center gap-2 font-semibold">{c.name} <Icon name="external" size={14} className="text-muted" /><span className="sr-only"> (opens in a new tab)</span></span>
                    <span className="mt-1 text-[14px] text-muted">{c.note}</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
