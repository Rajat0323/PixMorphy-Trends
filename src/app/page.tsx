import type { Metadata } from "next";
import { HomePageUi } from "@/components/home-page-ui";
import { posts, siteConfig } from "@/data/content";
import { getCmsPublishedPosts } from "@/lib/cms-db";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: { absolute: siteConfig.homepageTitle },
  description: siteConfig.description,
  keywords: siteConfig.homepageKeywords,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: siteConfig.homepageTitle,
    description: siteConfig.description,
    url: siteConfig.url,
    type: "website",
    locale: "en_IN",
    siteName: siteConfig.name,
    images: [{ url: `${siteConfig.url}/icon?size=512`, width: 512, height: 512, alt: "PixMorphy logo" }],
  },
  twitter: { card: "summary", title: siteConfig.homepageTitle, description: siteConfig.description, images: [`${siteConfig.url}/icon?size=512`] },
};

const latestPosts = [...posts]
  .sort(
    (a, b) =>
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
  )
  .slice(0, 9);

type PageProps = {
  searchParams: Promise<{ sent?: string }>;
};

export default async function Home({ searchParams }: PageProps) {
  const [{ sent }, cmsPosts] = await Promise.all([searchParams, getCmsPublishedPosts()]);

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    inLanguage: "en-IN",
  };

  return (
    <main className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-4 py-6 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />

      <HomePageUi
        publishedSlugs={[...posts, ...cmsPosts].map(post => post.slug)}
        latestPosts={latestPosts}
        latestCmsPosts={cmsPosts.slice(0, 3)}
        totalPosts={posts.length + cmsPosts.length}
        canSend={Boolean(siteConfig.contactEmail || process.env.WEB3FORMS_ACCESS_KEY || process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || process.env.TELEGRAM_BOT_TOKEN)}
        showSentMessage={sent === "1"}
      />
    </main>
  );
}
