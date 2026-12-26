import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/page-shell";
import { kitsDelivered, leads } from "@/lib/site";

const title = "About – Unwritten";
const description =
  "Unwritten began as a high school project in 2015. Today it’s a small team of volunteers funding school supplies for students in Ethiopia.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    url: "/about",
    siteName: "Unwritten",
    images: ["/opengraph-image"],
  },
};

export default function AboutPage() {
  return (
    <PageShell>
      <h1 className="text-[clamp(3.5rem,14vw,12rem)] leading-[0.95] font-medium tracking-[-0.065em]">
        About
      </h1>
      <div className="mt-12 border-t border-line pt-8 sm:mt-20 sm:pt-12 lg:grid lg:grid-cols-2">
        <div className="post max-w-2xl lg:col-start-2">
          <p>
            Unwritten began as a high school project in 2015. Today we’re a small
            team of volunteers who raise money, buy school supplies and get them to
            students who need them, mainly in Ethiopia.
          </p>
          <p>
            So far, that adds up to {kitsDelivered} year-long school kits.
          </p>

          <h2>Why school supplies</h2>
          <p>
            Without a pen or an exercise book, it’s hard to take part in a lesson.
            Supplies won’t solve everything in education, but they’re a barrier we
            can help remove. We wrote about{" "}
            <Link href="/blog/ethiopia-school-materials-education-gap">
              the cost of going to school in Ethiopia
            </Link>
            .
          </p>

          <h2>Our work in Bona</h2>
          <ul>
            <li>
              <strong>2025:</strong> we worked with Rotaract Club of Hawassa to
              share supplies with 60 students.{" "}
              <Link href="/blog/bona-school-materials-2025">Read about 2025</Link>
            </li>
            <li>
              <strong>2026:</strong> we went back as part of እንማር (Enimar), putting
              in 25,000 birr towards year-long kits planned for 36 students.{" "}
              <Link href="/blog/returning-to-bona-2026">Read about 2026</Link>
            </li>
          </ul>

          <h2>Who we work with</h2>
          <p>
            Rotaract Club of Hawassa leads እንማር and has worked with us in Bona both
            years. Ethioware and Ethio College Prep also gave school materials in
            2026.
          </p>

          <h2>Project leads</h2>
          <ul>
            {leads.map((lead) => (
              <li key={lead.href}>
                <a href={lead.href} target="_blank" rel="noreferrer">
                  {lead.name}
                </a>
              </li>
            ))}
          </ul>
          <p>
            Many more people have given, organized and shown up. You’ll find their
            names on <Link href="/">the home page</Link>, and you can{" "}
            <Link href="/help">join them</Link>.
          </p>
        </div>
      </div>
    </PageShell>
  );
}
