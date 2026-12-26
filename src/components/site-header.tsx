import Link from "next/link";

const link =
  "-my-3 inline-block py-3 text-sm whitespace-nowrap transition-colors hover:text-accent sm:text-base";

export function SiteHeader() {
  return (
    <header className="flex items-baseline gap-5 px-4 py-6 sm:gap-6 sm:px-8 sm:py-8 lg:px-12">
      <Link href="/" className="-my-3 inline-block py-3 text-lg font-semibold tracking-tight">
        Unwritten
      </Link>
      <Link href="/blog" className={link}>
        Blog
      </Link>
      <Link href="/about" className={link}>
        About
      </Link>
      <Link href="/help" className={link}>
        How to help
      </Link>
    </header>
  );
}
