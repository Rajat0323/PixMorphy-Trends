"use client";

import type { Post } from "@/data/content";
import type { CmsPostPreview } from "@/data/types";
import { BlogSearch } from "@/components/blog-search";
import { LocalizedBreadcrumbs } from "@/components/localized-breadcrumbs";
import { SectionHeading } from "@/components/section-heading";
import { tr } from "@/lib/i18n/translations";

type BlogIndexUiProps = {
  posts: Post[];
  cmsPosts: CmsPostPreview[];
  initialQuery: string;
};

export function BlogIndexUi({ posts, cmsPosts, initialQuery }: BlogIndexUiProps) {

  return (
    <div className="space-y-8">
      <LocalizedBreadcrumbs items={[{ type: "home" }, { type: "blog" }]} />
      <SectionHeading
        as="h1"
        eyebrow={tr("blogEyebrow")}
        title={tr("blogHeading")}
        description={tr("blogDesc")}
      />
      <BlogSearch key={initialQuery} posts={posts} cmsPosts={cmsPosts} initialQuery={initialQuery} />
    </div>
  );
}
