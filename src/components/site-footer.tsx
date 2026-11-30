import Link from "next/link";
import { site } from "@/config/site";
import { Logo } from "./logo";

const columns: { title: string; links: { href: string; label: string; external?: boolean }[] }[] = [
  {
    title: "Course",
    links: [
      { href: "/learn", label: "My course" },
      { href: "/videos", label: "Video lessons" },
      { href: "/quizzes", label: "Quizzes" },
      { href: "/projects", label: "Projects" },
      { href: "/certificate", label: "Certificate" },
    ],
  },
  {
    title: "Practice",
    links: [
      { href: "/challenges", label: "Coding challenges" },
      { href: "/playground", label: "Playground" },
      { href: "/submissions", label: "My submissions" },
    ],
  },
  {
    title: "Career",
    links: [
      { href: "/career", label: "Career hub" },
      { href: "/career/resume", label: "Resume" },
      { href: "/career/interview-prep", label: "Interview prep" },
      { href: "/career/upwork", label: "Upwork" },
    ],
  },
  {
    title: "More",
    links: [
      { href: site.youtube, label: "YouTube channel", external: true },
      { href: site.repo, label: "Source code on GitHub", external: true },
      { href: site.author.url, label: "About the author", external: true },
      { href: "/security", label: "Privacy and security" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-rule">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 text-[15px] text-muted sm:px-6 md:grid-cols-[1.6fr_repeat(4,1fr)]">
        <div>
          <p className="flex items-center gap-2.5 font-display text-lg font-bold text-ink">
            <span className="grid h-9 w-9 place-items-center rounded-xl border border-rule bg-card"><Logo /></span>
            {site.name}
          </p>
          <p className="mt-3 max-w-xs">A free, open-source route from your first HTML tag to your first developer job. Made by {site.author.name}.</p>
        </div>
        {columns.map((c) => (
          <nav key={c.title} aria-label={c.title}>
            <p className="font-semibold text-ink">{c.title}</p>
            <ul className="mt-3 space-y-2">
              {c.links.map((l) => (
                <li key={l.href}>
                  {l.external ? (
                    <a className="hover:text-ink" href={l.href} target="_blank" rel="noopener noreferrer">{l.label}</a>
                  ) : (
                    <Link className="hover:text-ink" href={l.href}>{l.label}</Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-rule">
        <p className="mx-auto max-w-6xl px-4 py-5 text-[14px] text-muted sm:px-6">{site.name} is free and open source. Code under the MIT license.</p>
      </div>
    </footer>
  );
}
