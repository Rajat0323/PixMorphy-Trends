import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AuthorCard } from "@/components/author-card";
import { BlogImage } from "@/components/blog-image";
import {
  BlogPostFaqSection,
  BlogPostReferences,
  BlogPostInternalLinks,
  BlogPostQuerySection,
  BlogPostRelatedSection,
  BlogPostSidebarUi,
  PostUpdatedLabel,
} from "@/components/blog-post-ui";
import {
  BlogPostSections,
} from "@/components/blog-post-sections";
import { FaqAccordion } from "@/components/faq-accordion";
import {
  getBlogBreadcrumbItems,
} from "@/lib/breadcrumbs";
import {
  LocalizedBreadcrumbs,
} from "@/components/localized-breadcrumbs";
import { ShareButtons } from "@/components/share-buttons";
import { authors, getPostBySlug, getRelatedPosts, posts, siteConfig } from "@/data/content";
import { getCategoryLabel } from "@/data/bhakti";
import { getBlogCoverUrl, getBlogSocialCoverUrl } from "@/lib/blog-cover";
import { cmsCanonical, getAbsoluteImageUrl, getAbsoluteUrl } from "@/lib/seo";
import { getCmsPublishedPost } from "@/lib/cms-db";
import { sanitizeCmsContent, reviseAgenticRoadmap } from "@/lib/cms-content";
import { CmsFeaturedImage } from "@/components/cms-featured-image";
import { getCmsImageUrl } from "@/lib/cms-image";

import { SalaryConverter } from "@/components/salary-converter";

const salarySlug = "ai-engineer-salary-2026-usa-vs-india";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = true;

function getCmsInternalLinks(value: unknown) {
  return String(value ?? "")
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .flatMap((line) => {
      const separator = line.indexOf("|");
      const label = separator >= 0 ? line.slice(0, separator).trim() : "";
      const target = separator >= 0 ? line.slice(separator + 1).trim() : line;
      try {
        const url = new URL(target, siteConfig.url);
        if (url.origin !== new URL(siteConfig.url).origin) return [];
        const href = `${url.pathname}${url.search}${url.hash}`;
        const knownPost = posts.find((post) => href === `/blog/${post.slug}`);
        const fallbackLabel = decodeURIComponent(url.pathname.split("/").filter(Boolean).at(-1) ?? "Related guide").replace(/-/g, " ");
        return [{ href, label: label || knownPost?.title || fallbackLabel }];
      } catch {
        return [];
      }
    });
}

function safeJsonLd(value: unknown) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const cmsPost = await getCmsPublishedPost(slug);
  if (cmsPost) {
    const savedTitle = String(cmsPost.seo_title || cmsPost.title);
    const useSalarySnippet = slug === salarySlug && savedTitle === "AI Engineer Salary 2026: USA vs India and 5 IT Roles";
    const title = useSalarySnippet ? "AI Engineer Salary in the US and India (2026)" : savedTitle;
    const description = useSalarySnippet ? "What is a US AI engineer salary in Indian rupees? Convert annual USD pay to monthly INR and compare 2026 US and India salary guides across five tech roles." : String(cmsPost.meta_description || cmsPost.excerpt || "");
    const image = getCmsImageUrl(cmsPost.featured_image);
    const articleUrl = cmsCanonical(slug, cmsPost.canonical);
    return {
      title,
      description,
      alternates: { canonical: articleUrl },
      openGraph: {
        title: String(cmsPost.og_title || title),
        description: String(cmsPost.og_description || description),
        type: "article",
        url: articleUrl,
        publishedTime: String(cmsPost.published_at ?? cmsPost.created_at ?? ""),
        modifiedTime: String(cmsPost.updated_at ?? cmsPost.published_at ?? cmsPost.created_at ?? ""),
        locale: "en_IN",
        siteName: siteConfig.name,
        images: image ? [{ url: image, alt: String(cmsPost.featured_image_alt ?? "") }] : [{ url: `${siteConfig.url}/icon?size=512`, width: 512, height: 512, alt: "PixMorphy logo" }],
      },
      twitter: {
        card: image ? "summary_large_image" : "summary",
        title: String(cmsPost.og_title || title),
        description: String(cmsPost.og_description || description),
        images: [image ?? `${siteConfig.url}/icon?size=512`],
      },
    };
  }
  const post = getPostBySlug(slug);

  if (!post) {
    return {};
  }

  const imageUrl = getAbsoluteImageUrl(getBlogSocialCoverUrl(post));
  const pageUrl = getAbsoluteUrl(`/blog/${post.slug}`);

  return {
    title: post.title,
    description: post.excerpt,
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      url: pageUrl,
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt ?? post.publishedAt,
      images: [
        {
          url: imageUrl,
          alt: post.imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [imageUrl],
    },
  };
}

export default async function BlogPage({ params }: PageProps) {
  const { slug } = await params;
  const cmsPost = await getCmsPublishedPost(slug);
  if (cmsPost) {
    const articleUrl = cmsCanonical(slug, cmsPost.canonical);
    const publishedAt = String(cmsPost.published_at ?? cmsPost.created_at ?? "");
    const updatedAt = String(cmsPost.updated_at ?? publishedAt);
    const authorName = "PixMorphy Editorial Team";
    const categories = Array.isArray(cmsPost.categories) ? cmsPost.categories.map(String) : [];
    const tags = Array.isArray(cmsPost.tags) ? cmsPost.tags.map(String) : [];
    const internalLinks = getCmsInternalLinks(cmsPost.internal_links);
    const suggested = slug === salarySlug
      ? [{ label: "Compare two offers beyond base pay", href: "/blog/ai-engineer-salary-india-2026-real-journey" }]
      : [{ label: "Build a retrieval evaluation set", href: "/blog/rag-evaluation-for-beginners" }];
    if (slug === "agentic-ai-engineer-roadmap-2026") {
      suggested.push(
        { label: "Test automated ticket routing with a review queue", href: "/blog/ai-ticket-classification-project" },
        { label: "From RF engineering to GenAI through automation", href: "/blog/from-rf-engineer-to-genai-engineer-career-switch" },
        { label: "Compare AI engineer salaries in India and the US", href: "/blog/" + salarySlug },
      );
    }
    suggested.push({ label: "Browse career paths and projects", href: "/category/career" });
    for (const link of suggested) {
      if (link.href !== "/blog/" + slug && !internalLinks.some(item => item.href === link.href)) internalLinks.push(link);
    }
    const cmsImageUrl = getCmsImageUrl(cmsPost.featured_image);
    const articleSchema = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: String(cmsPost.title),
      description: String(cmsPost.meta_description || cmsPost.excerpt || ""),
      datePublished: publishedAt || undefined,
      dateModified: updatedAt || undefined,
      articleSection: categories,
      keywords: tags,
      inLanguage: "en-IN",
      author: { "@type": "Organization", name: authorName, url: siteConfig.url },
      publisher: {
        "@type": "Organization",
        name: siteConfig.name,
        url: siteConfig.url,
        logo: { "@type": "ImageObject", url: `${siteConfig.url}/icon?size=512` },
      },
      image: cmsImageUrl ? [cmsImageUrl] : undefined,
      mainEntityOfPage: articleUrl,
    };

    return (
      <main className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-6">
        <nav aria-label="Breadcrumb" className="mb-5 text-sm text-slate-600">
          <Link href="/" className="hover:text-blue-700">PixMorphy</Link>
          <span aria-hidden="true"> / </span>
          <Link href="/blog" className="hover:text-blue-700">Blog</Link>
          <span aria-hidden="true"> / </span>
          <span aria-current="page" className="text-slate-900">{String(cmsPost.title)}</span>
        </nav>
        <article lang="en-IN" className="mx-auto rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-5 sm:p-9">
          <div className="flex flex-wrap items-center gap-3 text-sm text-[color:var(--text-muted)]">
            {categories.map((category) => <span key={category} className="rounded-full bg-[color:var(--surface-muted)] px-3 py-1 font-semibold text-[color:var(--accent)]">{category}</span>)}
            <span>{authorName}</span>
            {publishedAt ? <time dateTime={publishedAt}>{new Date(publishedAt).toLocaleDateString("en-IN")}</time> : null}
            {updatedAt && updatedAt !== publishedAt ? <span>Updated {new Date(updatedAt).toLocaleDateString("en-IN")}</span> : null}
          </div>
          <h1 className="headline-font mt-5 text-3xl font-bold leading-tight tracking-tight text-[color:var(--text-primary)] sm:text-5xl">{String(cmsPost.title)}</h1>
          {cmsPost.excerpt ? <p className="mt-5 max-w-3xl text-lg leading-8 text-[color:var(--text-secondary)]">{String(cmsPost.excerpt)}</p> : null}
          {slug === salarySlug && <SalaryConverter />}
          {cmsPost.featured_image ? (
            <figure className="mt-8 overflow-hidden rounded-xl border border-[color:var(--border)]">
              <CmsFeaturedImage src={String(cmsPost.featured_image)} alt={String(cmsPost.featured_image_alt ?? "")} title={String(cmsPost.title)} />
            </figure>
          ) : null}
          <div className="cms-article-body mt-8" dangerouslySetInnerHTML={{ __html: slug === "agentic-ai-engineer-roadmap-2026" ? reviseAgenticRoadmap(sanitizeCmsContent(cmsPost.content)) : sanitizeCmsContent(cmsPost.content) }} />
          {slug === "from-rf-engineer-to-genai-engineer-career-switch" && (
            <section className="mt-8 space-y-3 rounded-xl border border-[color:var(--border)] p-5">
              <h2 className="text-xl font-bold">Practice interview question for an automation engineer</h2>
              <p>Two suppliers both send invoice 42. The spreadsheet contains one row, yet the extraction log shows two correct totals. Where would you look first?</p>
              <details>
                <summary className="cursor-pointer font-semibold underline underline-offset-4">Check your reasoning</summary>
                <p className="mt-3">Inspect the step that writes the rows. If it uses only the invoice number as a key, the second write can replace the first. Reverse the input order. If the surviving supplier changes, you have a clue that the write order matters.</p>
                <p className="mt-3">Try a supplier ID and invoice number together. Run both orders again and check that each supplier keeps the right total. Then send a second copy from the same supplier and flag the duplicate for review.</p>
              </details>
              <p>Try the <Link className="underline" href="/invoice-ai-project">five-invoice exercise</Link> and record what failed before you changed the rule.</p>
            </section>
          )}
          {slug === "agentic-ai-engineer-roadmap-2026" && (
            <section className="mt-8 space-y-3 rounded-xl border border-[color:var(--border)] p-5">
              <h2 className="text-xl font-bold">Agentic AI portfolio checklist</h2>
              <p>Use this checklist to turn a demo into a project you can explain in an interview. Start with the <Link className="underline" href="/invoice-ai-project">invoice extraction project</Link>.</p>
              <ol className="list-decimal space-y-2 pl-5">
                <li>Define the decision. Should the agent accept an invoice, ask for missing fields or send it for review?</li>
                <li>Prepare ten fictional invoices. Include a duplicate, a missing date and a total that disagrees with the line items. Write the expected decision for each.</li>
                <li>Run a simple rules-based version first. Record which decisions it gets right and where it fails.</li>
                <li>Give the agent a read-only lookup tool and log each call. Require human approval before any change to a record.</li>
                <li>Run both versions on the same examples. Report correct decisions out of ten, unnecessary tool calls, latency and cost. Describe one failure you could reproduce.</li>
              </ol>
              <p>Save the checklist with your project notes using Print and then Save as PDF.</p>
              <h3 className="text-lg font-semibold">2027 learning checkpoints</h3>
              <ul className="list-disc space-y-2 pl-5">
                <li>Before choosing a framework, compare five recent job descriptions for the same role in your target city and list the repeated requirements.</li>
                <li>For each tool-calling project, test timeouts, invalid arguments, unauthorized access and duplicate requests; keep a record of expected and observed outcomes.</li>
                <li>Pin model and library versions in your project README. Measure the same test set after upgrading rather than assuming newer components are more reliable.</li>
              </ul>
            </section>
          )}
          {internalLinks.length ? (
            <nav aria-label="Related guides" className="mt-10 rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface-muted)] p-5">
              <h2 className="text-lg font-bold text-[color:var(--text-primary)]">Related guides</h2>
              <ul className="mt-3 list-inside list-disc space-y-2">
                {internalLinks.map((link) => <li key={`${link.href}-${link.label}`}><a href={link.href} className="font-medium text-[color:var(--accent)] underline underline-offset-2">{link.label}</a></li>)}
              </ul>
            </nav>
          ) : null}
          {String(cmsPost.sources ?? "").trim() ? (
            <section className="mt-10 border-t border-[color:var(--border)] pt-6">
              <h2 className="text-xl font-bold text-[color:var(--text-primary)]">References and sources</h2>
              <ul className="mt-3 list-inside list-disc space-y-2 text-sm">
                {String(cmsPost.sources).split(/\r?\n/).filter(Boolean).map((source: string, index: number) => {
                  const url = source.match(/https:\/\/\S+/)?.[0];
                  return <li key={`${source}-${index}`}>{url ? <><span>{source.slice(0, source.indexOf(url)).trim()}</span> <a href={url} target="_blank" rel="noopener noreferrer" className="break-all text-[color:var(--accent)] underline">{url}</a></> : source}</li>;
                })}
              </ul>
            </section>
          ) : null}
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(articleSchema) }} />
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "PixMorphy", item: siteConfig.url },
              { "@type": "ListItem", position: 2, name: "Blog", item: getAbsoluteUrl("/blog") },
              { "@type": "ListItem", position: 3, name: String(cmsPost.title), item: articleUrl },
            ],
          }) }} />
        </article>
      </main>
    );
  }
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = getRelatedPosts(post.relatedSlugs);
  const coverUrl = getBlogCoverUrl(post);
  const authorProfile = authors[post.author as keyof typeof authors];
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    image: [getAbsoluteImageUrl(coverUrl)],
    datePublished: post.publishedAt,
    dateModified: post.updatedAt ?? post.publishedAt,
    inLanguage: "en-IN",
    articleSection: getCategoryLabel(post.category),
    keywords: post.keywords.join(", "),
    isAccessibleForFree: true,
    author: {
      "@type": post.author === "Rajat" ? "Person" : "Organization",
      name: post.author,
      description: authorProfile?.bio,
      ...(post.author === "Rajat" ? { jobTitle: authorProfile?.jobTitle } : { url: siteConfig.url }),
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      logo: {
        "@type": "ImageObject",
        url: `${siteConfig.url}/icon?size=512`,
      },
    },
    mainEntityOfPage: getAbsoluteUrl(`/blog/${post.slug}`),
    url: getAbsoluteUrl(`/blog/${post.slug}`),
  };

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(articleSchema) }}
      />

      <div className="mb-6">
        <LocalizedBreadcrumbs items={getBlogBreadcrumbItems(post)} />
      </div>

      <div className="grid gap-8 xl:grid-cols-[minmax(0,760px)_300px] xl:items-start">
        <article lang="en-IN" className="blog-content-lock space-y-8">
          <header className="overflow-hidden rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)]">
            <div className="p-5 sm:p-8">
              <div className="flex flex-wrap items-center gap-3 text-sm text-[color:var(--text-muted)]">
                <span className="rounded-full bg-[color:var(--surface-muted)] px-3 py-1 font-semibold text-[color:var(--accent)]">{getCategoryLabel(post.category)}</span>
                <time dateTime={post.publishedAt}>{new Date(post.publishedAt).toLocaleDateString("en-IN")}</time>
                <span>{post.readTime}</span>
              </div>
              <h1 className="headline-font mt-5 max-w-4xl text-3xl font-semibold leading-tight tracking-tight text-[color:var(--text-primary)] sm:text-5xl">
                {post.title}
              </h1>
              <p className="mt-5 max-w-3xl text-lg leading-8 text-[color:var(--text-secondary)]">{post.excerpt}</p>
              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[color:var(--border)] pt-4 text-sm text-[color:var(--text-muted)]">
                <span className="font-semibold text-[color:var(--text-primary)]">{post.author}</span>
                {post.updatedAt && post.updatedAt !== post.publishedAt ? (
                  <PostUpdatedLabel date={new Date(post.updatedAt).toLocaleDateString("en-IN")} />
                ) : null}
              </div>
            </div>
            <figure className={`relative article-hero-cover bg-gradient-to-br ${post.heroAccent}`}>
              <BlogImage
                src={coverUrl}
                alt={post.imageAlt}
                fill
                priority
                sizes="(max-width: 1280px) 100vw, 760px"
                className="object-cover"
                style={{
                  objectPosition: post.imageObjectPosition ?? "center",
                }}
              />
              <figcaption className="sr-only">{post.imageAlt}</figcaption>
            </figure>
          </header>

          <BlogPostSections post={post} />

          <div className="mx-auto w-full max-w-3xl space-y-8">
          {post.references?.length ? <BlogPostReferences references={post.references} /> : null}
          {post.internalLinks?.length ? (
            <BlogPostInternalLinks links={post.internalLinks} />
          ) : null}

          <BlogPostFaqSection>
            <FaqAccordion items={post.faq} />
          </BlogPostFaqSection>

          <ShareButtons title={post.title} slug={post.slug} />

          <BlogPostQuerySection slug={post.slug} />

          <AuthorCard author={post.author} />

          <BlogPostRelatedSection relatedPosts={relatedPosts} />
          </div>
        </article>

        <aside className="space-y-6 xl:sticky xl:top-24">
          <BlogPostSidebarUi currentSlug={post.slug} posts={posts} />
        </aside>
      </div>
    </main>
  );
}
