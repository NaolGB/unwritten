import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/page-shell";
import { ctaHref } from "@/lib/site";

const title = "How to help – Unwritten";
const description =
  "Help fund a year-long school kit, lend your time, or bring your club or company along.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    url: "/help",
    siteName: "Unwritten",
    images: ["/opengraph-image"],
  },
};

export default function HelpPage() {
  return (
    <PageShell>
      <h1 className="text-[clamp(3.25rem,12vw,11rem)] leading-[0.95] font-medium tracking-[-0.065em]">
        How to help
      </h1>
      <div className="mt-12 border-t border-line pt-8 sm:mt-20 sm:pt-12 lg:grid lg:grid-cols-2">
        <div className="post max-w-2xl lg:col-start-2">
          <p>
            In 2027, we want to reach more students. Here are three ways to be part
            of it.
          </p>

          <h2>Fund a kit</h2>
          <p>
            A kit is meant to last one student the school year. In 2026, that meant
            eight exercise books and eight pens. We put in 25,000 birr, planned to
            cover 36 kits plus spares.
          </p>
          <p>
            Message us with what you have in mind, and we’ll tell you how to give.
          </p>

          <h2>Lend your time</h2>
          <p>
            We’re all volunteers. You could help raise money, organize supplies or
            join a distribution day.
          </p>

          <h2>Bring your club or company</h2>
          <p>
            Partners can fund kits, give materials or run a project with us. You can
            see how that worked in{" "}
            <Link href="/blog/returning-to-bona-2026">Bona in 2026</Link>.
          </p>

          <h2>Say hi</h2>
          <p>
            <a href={ctaHref} target="_blank" rel="noreferrer">
              Message Naol on LinkedIn
            </a>{" "}
            and say which of these interests you. Questions are welcome too.
          </p>
        </div>
      </div>
    </PageShell>
  );
}
