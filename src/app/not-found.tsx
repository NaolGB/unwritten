import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/page-shell";

export const metadata: Metadata = {
  title: "Page not found – Unwritten",
  description: "This page doesn’t exist.",
};

const link =
  "-my-2 inline-block py-2 underline decoration-foreground/40 decoration-1 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent";

export default function NotFound() {
  return (
    <PageShell>
      <p className="font-mono text-xs tracking-wider text-muted uppercase">404</p>
      <h1 className="mt-5 max-w-5xl text-[clamp(2.75rem,9vw,8rem)] leading-[0.98] font-medium tracking-[-0.06em]">
        This page is still unwritten
      </h1>
      <p className="mt-8 max-w-2xl text-xl leading-relaxed sm:text-2xl">
        The address may be mistyped, or the page may have moved.
      </p>
      <div className="mt-8 flex flex-wrap gap-x-8 gap-y-4 text-xl sm:text-2xl">
        <Link href="/" className={link}>
          Go home
        </Link>
        <Link href="/blog" className={link}>
          Read the blog
        </Link>
      </div>
    </PageShell>
  );
}
