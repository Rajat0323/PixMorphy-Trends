import Link from "next/link";
import { getCmsPublishedPosts } from "@/lib/cms-db";
import { CmsPostCard } from "@/components/cms-post-card";
export const revalidate = 300;
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PostCard } from "@/components/post-card";
import { SectionHeading } from "@/components/section-heading";
import { CATEGORY_SLUG_LABELS } from "@/data/bhakti";
import { siteConfig } from "@/data/content";
import { getActiveCategorySlugs, getPostsByCategorySlug, slugToCategory } from "@/lib/seo";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getActiveCategorySlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = slugToCategory[slug];
  const label = CATEGORY_SLUG_LABELS[slug] ?? category;

  if (!category) {
    return {};
  }

  return {
    title: `${label} guides`,
    description: `Explore career guides, AI learning plans and practical projects for students and early-career engineers.`,
    alternates: {
      canonical: `/category/${slug}`,
    },
    openGraph: {
      title: `${label} | PixMorphy`,
      description: `Explore career guides, AI learning plans and practical projects for students and early-career engineers.`,
      url: `${siteConfig.url}/category/${slug}`,
      type: "website",
      locale: "en_IN",
      siteName: siteConfig.name,
      images: [{ url: `${siteConfig.url}/icon?size=512`, width: 512, height: 512, alt: "PixMorphy logo" }],
    },
    twitter: { card: "summary", title: `${label} guides | PixMorphy`, description: "Explore career guides, AI learning plans and practical projects for students and early-career engineers.", images: [`${siteConfig.url}/icon?size=512`] },
  };
}

export default async function CategoryPage({ params }: PageProps) {
  const { slug } = await params;
  const category = slugToCategory[slug];
  const label = CATEGORY_SLUG_LABELS[slug] ?? category;
  const categoryPosts = getPostsByCategorySlug(slug);

  if (!category) {
    notFound();
  }

  const published = await getCmsPublishedPosts();
  const career = published.filter(post => post.categories?.some(value => /career|artificial intelligence|generative ai/i.test(value)));
  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="space-y-8">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "All guides", href: "/blog" },
            { label: label ?? category },
          ]}
        />
        <SectionHeading
          as="h1"
          eyebrow="Category"
          title={`${label} guides`}
          description={`Explore practical career advice and step-by-step learning plans.`}
        />
        <section className="space-y-3 rounded-2xl border p-6">
          <h2 className="text-xl font-semibold">Which project fits your experience?</h2>
          <p>If you already work with spreadsheets, <Link className="underline" href="/invoice-ai-project">check five fictional invoices</Link> and explain which fields need review.</p>
          <p>If you have built a chatbot, <Link className="underline" href="/blog/rag-evaluation-for-beginners">score its retrieval and answers separately</Link> before adding more features.</p>
        </section>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {career.map(post => <CmsPostCard key={post.slug} post={post} />)}
          {categoryPosts.filter(post => !career.some(item => item.slug === post.slug)).map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </div>
    </main>
  );
}
