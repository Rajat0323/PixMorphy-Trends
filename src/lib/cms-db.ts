import "server-only";
import { neon } from "@neondatabase/serverless";
import type { CmsPostPreview } from "@/data/types";

export function cmsDb() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("CMS database is not configured. Set DATABASE_URL.");
  return neon(url);
}

// Keep private drafts out of all public surfaces, including RSS and search.
const transitionSlug = "from-rf-engineer-to-genai-engineer-career-switch";
const transition = {
  title: "From RF Engineering to GenAI Through Automation",
  excerpt: "How to turn troubleshooting and automation experience into a GenAI portfolio, with a worked example of an invoice review workflow.",
  featured_image: "https://www.pixmorphy.in/images/blog/ai-career-roadmap-2026-cover.png", featured_image_alt: "AI career roadmap connecting skills, projects and evaluation", updated_at: "2027-01-01T00:00:00Z",
  tags: ["Career transition", "RPA", "GenAI"], categories: ["Career"],
};

const publicTransition = {
  ...transition, seo_title: transition.title, meta_description: transition.excerpt,
  og_title: transition.title, og_description: transition.excerpt, sources: "", canonical: "",
  internal_links: "Test a five-invoice workflow|/invoice-ai-project\nPlan your first AI project|/blog/ai-career-kaise-shuru-kare-beginners-roadmap-2026-hindi",
  content: `<h2>What carries over from RF engineering?</h2>
  <p>In radio-frequency troubleshooting, a poor reading is a starting point. You check the instrument, the conditions and the signal path before replacing equipment. The same habit helps when an AI application gives a wrong answer. First find the step where the evidence changed.</p>
  <h2>Use automation as the bridge</h2>
  <p>Consider a batch of invoices in one file. An automation can split the pages and write rows to a spreadsheet. The harder question is whether each total belongs to the supplier on that row. A successful export tells you very little about that.</p>
  <p>For a practice build, invent two suppliers with the same invoice number. Give the first a total of 540 and the second 720. Then reverse the page order. A workflow that joins on invoice number alone can silently overwrite a record. Store the source page alongside the supplier and invoice number, and flag ambiguous matches.</p>
  <h2>What should the model do?</h2>
  <p>Use the model to interpret varying labels such as “balance due” and “invoice total”. Keep arithmetic checks in code. If the two labels refer to different amounts after a partial payment, preserve both fields and ask for review instead of choosing the larger value.</p>
  <h2>What to show in an interview</h2>
  <ul><li>A small set of fictional documents with expected answers, including one with no total.</li><li>A trace showing the source page, extracted fields, validation result and review decision for one failure.</li><li>A comparison of the original rule and the revised workflow on the same examples. Count incorrect approvals separately from unnecessary reviews.</li></ul>
  <p>Explain the trade-off. Sending every invoice for review prevents automatic mistakes but saves no review time. A useful demo shows which cases you can handle reliably and which still need a person.</p>`,
};

const roadmapSlug = "agentic-ai-engineer-roadmap-2026";
const roadmapOldTitle = "How to Become an Agentic AI Engineer in India in 2026: Skills, Roadmap, Projects & Salary";
const roadmapRevision = {
  title: "Agentic AI Engineer Roadmap 2027: India",
  excerpt: "A six-month Agentic AI learning plan for India: Python, LLMs, RAG, LangGraph, five portfolio projects and how to research current salary data.",
};
const roadmapPublicRevision = {
  ...roadmapRevision, seo_title: roadmapRevision.title, meta_description: roadmapRevision.excerpt,
  og_title: roadmapRevision.title, og_description: roadmapRevision.excerpt,
};

// Public features added independently of the CMS editor.
const revisions: Record<string, string> = {
  "ai-engineer-salary-2026-usa-vs-india": "2026-12-29",
  "agentic-ai-engineer-roadmap-2026": "2027-01-01",
};

export function publicModified(slug: string, timestamp: unknown) {
  if (slug === transitionSlug) return transition.updated_at;
  const date = new Date(String(timestamp));
  const revision = revisions[slug];
  if (typeof revision === "string" && !(date.getTime() >= Date.parse(revision))) {
    return new Date(revision).toISOString();
  }
  return Number.isFinite(date.getTime()) ? date.toISOString() : "";
}

export async function getCmsPublishedPost(slug: string) {
  if (!process.env.DATABASE_URL) return null;
  try { const rows=await cmsDb()`SELECT * FROM cms_posts WHERE slug=${slug} AND status='published'`; const row = rows[0];
    if (!row) return null;
    const published: Record<string, unknown> = slug === transitionSlug ? { ...row, ...publicTransition } : slug === roadmapSlug && row.title === roadmapOldTitle ? { ...row, ...roadmapPublicRevision } : { ...row };
    published.updated_at = publicModified(slug, row.updated_at ?? row.published_at);
    return published; }
  catch { return null; }
}

export async function getCmsPublishedPosts(limit = 100): Promise<CmsPostPreview[]> {
  if (!process.env.DATABASE_URL) return [];
  const safeLimit = Math.max(1, Math.min(Math.floor(limit), 1000));
  try {
    const rows = await cmsDb()`
      SELECT slug,title,excerpt,categories,tags,'PixMorphy Editorial Team' AS author,published_at,updated_at,featured_image,featured_image_alt
      FROM cms_posts
      WHERE status='published'
      ORDER BY GREATEST(published_at, updated_at) DESC NULLS LAST, published_at DESC NULLS LAST
      LIMIT ${safeLimit}
    `;
    return (rows as unknown as CmsPostPreview[]).map(post =>
      post.slug === transitionSlug ? { ...post, ...transition } : { ...post, ...(post.slug === roadmapSlug && post.title === roadmapOldTitle ? roadmapRevision : {}), updated_at: publicModified(post.slug, post.updated_at ?? post.published_at) }
    );
  } catch (error) {
    console.error("Could not load published CMS articles", error);
    return [];
  }
}

export const DEFAULT_GUIDANCE_SOURCES = [
  "https://developers.google.com/search/updates/search_docs_updates.rss",
  "https://developers.google.com/search/updates",
  "https://developers.google.com/search/blog",
  "https://developers.google.com/search/docs/essentials",
  "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
  "https://developers.google.com/search/docs/essentials/spam-policies",
  "https://developers.google.com/search/docs/fundamentals/seo-starter-guide",
  "https://developers.google.com/search/docs/appearance/structured-data/article",
];
