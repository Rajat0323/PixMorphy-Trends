"use client";

import { useMemo, useState } from "react";
import { PostCard } from "@/components/post-card";
import { CmsPostCard } from "@/components/cms-post-card";
import type { Post } from "@/data/content";
import type { CmsPostPreview } from "@/data/types";
import { getCategoryLabel } from "@/data/bhakti";
import { tr } from "@/lib/i18n/translations";

type BlogSearchProps = { posts: Post[]; cmsPosts: CmsPostPreview[]; initialQuery?: string };
type SearchResult = { source: Post | CmsPostPreview; slug: string; title: string; excerpt: string; category: string; author: string; keywords: string[]; publishedAt?: string | null };

export function BlogSearch({ posts, cmsPosts, initialQuery = "" }: BlogSearchProps) {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState("");

  const searchablePosts = useMemo<SearchResult[]>(() => [
    ...cmsPosts.map((post) => ({ source: post, slug: post.slug, title: post.title, excerpt: post.excerpt, category: (post.categories ?? []).join(" · "), author: post.author || "PixMorphy", keywords: post.tags ?? [], publishedAt: post.published_at })),
    ...posts.filter(post => !cmsPosts.some(item => item.slug === post.slug)).map((post) => ({ source: post, slug: post.slug, title: post.title, excerpt: post.excerpt, category: getCategoryLabel(post.category), author: post.author, keywords: post.keywords, publishedAt: post.publishedAt })),
  ].sort((a, b) => Date.parse(b.publishedAt || "1970-01-01") - Date.parse(a.publishedAt || "1970-01-01")), [posts, cmsPosts]);

  const categories = [...new Set(searchablePosts.flatMap((post) => post.category.split(" · ").filter(Boolean)))];
  const filteredPosts = useMemo(() => {
    const terms = query.toLowerCase().trim().split(/\s+/);
    return searchablePosts.filter((post) => {
      const categoryMatch = !category || post.category.split(" · ").includes(category);
      const searchableText = [post.title, post.excerpt, post.category, post.author, ...post.keywords].join(" ").toLocaleLowerCase();
      return categoryMatch && terms.every(term => searchableText.includes(term));
    });
  }, [searchablePosts, query, category]);

  return (
    <div className="space-y-5">
      <div className="blog-search-tools rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-4 sm:p-5">
        <label className="block">
          <span className="sr-only">{tr("navSearch")}</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={tr("blogSearchPlaceholder")}
            className="min-h-12 w-full rounded-xl border border-[color:var(--border)] bg-white px-4 text-sm text-[color:var(--text-primary)] outline-none transition placeholder:text-[color:var(--text-muted)] focus:border-[color:var(--accent)]"
          />
        </label>
        {categories.length > 0 ? (
          <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label={"Filter articles by category"}>
            <button type="button" onClick={() => setCategory("")} aria-pressed={!category} className={`rounded-full px-4 py-2 text-xs font-bold transition ${!category ? "bg-[color:var(--accent)] text-white" : "border border-[color:var(--border)] text-[color:var(--text-secondary)] hover:border-[color:var(--accent)]"}`}>
              {"All guides"}
            </button>
            {categories.map((item) => <button type="button" key={item} onClick={() => setCategory(item)} aria-pressed={category === item} className={`rounded-full px-4 py-2 text-xs font-bold transition ${category === item ? "bg-[color:var(--accent)] text-white" : "border border-[color:var(--border)] text-[color:var(--text-secondary)] hover:border-[color:var(--accent)]"}`}>{item}</button>)}
          </div>
        ) : null}
      </div>

      <h2 aria-live="polite" className="text-xl font-semibold text-[color:var(--text-primary)]">
        {filteredPosts.length} {filteredPosts.length === 1 ? "guide" : "guides"}
      </h2>

      {filteredPosts.length ? (
        <div className="blog-card-grid">
          {filteredPosts.map(({ source }) => "published_at" in source
            ? <CmsPostCard key={source.slug} post={source} />
            : <PostCard key={source.slug} post={source} />
          )}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-[color:var(--border-strong)] bg-[color:var(--surface)] px-6 py-12 text-center">
          <h3 className="text-lg font-bold">{"No matching guides"}</h3>
          <p className="mt-2 text-sm text-[color:var(--text-secondary)]">{"Try a different search or clear the category filter."}</p>
          <button type="button" onClick={() => { setQuery(""); setCategory(""); }} className="mt-5 rounded-full bg-[color:var(--accent)] px-5 py-2.5 text-sm font-bold text-white">{"Clear filters"}</button>
        </div>
      )}
    </div>
  );
}
