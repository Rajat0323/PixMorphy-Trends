import type { MetadataRoute } from "next";
import { posts, siteConfig } from "@/data/content";
import { cmsCanonical, getActiveCategorySlugs } from "@/lib/seo";
import { cmsDb } from "@/lib/cms-db";

// Refresh even when a CMS publish does not invalidate this route.
export const revalidate = 300;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: siteConfig.url,
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${siteConfig.url}/blog`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${siteConfig.url}/about`,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${siteConfig.url}/contact`,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${siteConfig.url}/privacy`,
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: `${siteConfig.url}/disclaimer`,
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: `${siteConfig.url}/editorial-policy`,
      changeFrequency: "yearly",
      priority: 0.4,
    },
    { url: `${siteConfig.url}/invoice-ai-project` },
    ...getActiveCategorySlugs().map((slug) => ({
      url: `${siteConfig.url}/category/${slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
  ];

  const articles = new Map<string, MetadataRoute.Sitemap[number]>();
  function addArticle(slug: string, timestamp: string) {
    const url = `${siteConfig.url}/blog/${slug}`;
    const date = new Date(timestamp);
    articles.set(slug, {
      url,
      lastModified: Number.isFinite(date.getTime()) ? date : undefined,
    });
  }

  for (const post of posts) {
    addArticle(post.slug, post.updatedAt ?? post.publishedAt);
  }

  // CMS routes take precedence over static posts. Let database errors propagate
  // so a failed regeneration does not replace the last good sitemap.
  if (process.env.DATABASE_URL) {
    const rows = await cmsDb()`
      SELECT slug, canonical, updated_at, published_at
      FROM cms_posts WHERE status = 'published' ORDER BY slug
    `;
    for (const row of rows) {
      const slug = String(row.slug);
      const url = `${siteConfig.url}/blog/${slug}`;
      if (cmsCanonical(slug, row.canonical) !== url) {
        articles.delete(slug);
        continue;
      }
      addArticle(slug, slug === "from-rf-engineer-to-genai-engineer-career-switch" ? "2026-12-28" : String(row.updated_at ?? row.published_at));
    }
  }

  return [...staticPages, ...articles.values()];
}
