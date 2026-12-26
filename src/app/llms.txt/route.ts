import { getPosts } from "@/lib/posts";
import { ctaHref, kitsDelivered, leads, linkedInPage, siteUrl, tagline } from "@/lib/site";

// A plain-text guide to the site for AI assistants: https://llmstxt.org
export function GET() {
  const posts = getPosts().map(
    (post) =>
      `- [${post.title}](${siteUrl}/blog/${post.slug}): ${post.date}.${post.description ? ` ${post.description}` : ""}`,
  );

  const text = `# Unwritten

> ${tagline}. ${kitsDelivered} year-long school kits delivered in Ethiopia since 2015.

Unwritten is a volunteer-run initiative that began as a high school project in 2015. It raises money, buys school supplies and gets them to students, mainly in Ethiopia. In 2025 and 2026 it worked in Bona with Rotaract Club of Hawassa.

- Project leads: ${leads.map((lead) => lead.name).join(", ")}
- To donate, volunteer or partner, message Naol Basaye on LinkedIn: ${ctaHref}

## Pages

- [Home](${siteUrl}): What Unwritten does and the people behind it
- [About](${siteUrl}/about): How it started, its work in Bona and its partners
- [How to help](${siteUrl}/help): Funding a kit, volunteering and partnering
- [LinkedIn](${linkedInPage}): Updates
${posts.length > 0 ? `\n## Blog\n\n${posts.join("\n")}\n` : ""}`;

  return new Response(text, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
