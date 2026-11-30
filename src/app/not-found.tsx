import Link from "next/link";
import { Icon } from "@/components/icons";

// Next.js sends this with a 404 status and a noindex robots tag.
export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <p className="font-display text-7xl font-black text-gradient">404</p>
      <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight">There&apos;s no stop here.</h1>
      <p className="mt-3 text-ink/80">This page doesn&apos;t exist, or it was renamed. These are good places to pick up again:</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/learn" className="btn-primary">My course</Link>
        <Link href="/challenges" className="btn-secondary"><Icon name="code" size={16} /> Coding challenges</Link>
        <Link href="/" className="btn-secondary">Home page</Link>
      </div>
    </div>
  );
}
