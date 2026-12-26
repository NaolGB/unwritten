"use client";

import Link from "next/link";
import { useEffect } from "react";
import { SiteHeader } from "@/components/site-header";

export default function ErrorPage({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <>
      <title>Something went wrong – Unwritten</title>
      <SiteHeader />
      <main id="content" className="px-4 pt-10 pb-20 sm:px-8 sm:pt-16 sm:pb-28 lg:px-12">
        <h1 className="max-w-5xl text-[clamp(2.75rem,9vw,8rem)] leading-[0.98] font-medium tracking-[-0.06em]">
          Something went wrong
        </h1>
        <p className="mt-8 max-w-2xl text-xl leading-relaxed sm:text-2xl">
          This page didn’t load properly. Trying again often fixes it.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4 text-lg">
          <button
            type="button"
            onClick={() => retry()}
            className="min-h-11 cursor-pointer rounded-full bg-accent px-6 py-3 font-medium text-white transition hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent active:scale-95"
          >
            Try again
          </button>
          <Link
            href="/"
            className="-my-2 inline-block py-2 underline decoration-foreground/40 decoration-1 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
          >
            Go home
          </Link>
        </div>
      </main>
    </>
  );
}
