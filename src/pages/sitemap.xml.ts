import { getCollection } from "astro:content";

const site = "https://akbarafandi.my.id";

export async function GET() {
  const posts = (await getCollection("blog")).filter((post) => !post.data.draft);
  const urls = [
    { loc: "/", changefreq: "monthly", priority: "1.0" },
    { loc: "/blog/", changefreq: "monthly", priority: "0.7" },
    ...posts.map((post) => ({
      loc: `/blog/${post.id}/`,
      lastmod: post.data.date.toISOString(),
      changefreq: "monthly",
      priority: "0.6",
    })),
  ];

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (url) => `  <url>
    <loc>${new URL(url.loc, site).toString()}</loc>
    ${"lastmod" in url ? `<lastmod>${url.lastmod}</lastmod>` : ""}
    <changefreq>${url.changefreq}</changefreq>
    <priority>${url.priority}</priority>
  </url>`,
  )
  .join("\n")}
</urlset>
`;

  return new Response(body, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
}
