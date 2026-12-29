"use client";

import Link from "next/link";
import type { Post } from "@/data/content";
import type { CmsPostPreview } from "@/data/types";
import { CmsPostCard } from "@/components/cms-post-card";
import { QueryForm } from "@/components/query-form";
import { PostCard } from "@/components/post-card";
import { SectionHeading } from "@/components/section-heading";
import { tr } from "@/lib/i18n/translations";

type HomePageUiProps = {
  latestPosts: Post[];
  latestCmsPosts: CmsPostPreview[];
  publishedSlugs?: string[];
  totalPosts: number;
  canSend: boolean;
  showSentMessage: boolean;
};

export function HomePageUi({ latestPosts, latestCmsPosts, publishedSlugs, totalPosts, canSend, showSentMessage }: HomePageUiProps) {
  const published = new Set(publishedSlugs ?? [...latestPosts, ...latestCmsPosts].map(post => post.slug));
  const careerPaths = [
    { title: "First AI job after BTech", detail: "Choose a role and plan what to show in your first technical interview.", href: "/blog/btech-fresher-ai-career-strategy-2025-2026-hindi" },
    { title: "AI career roadmap for beginners", detail: "Work from Python basics toward a small project you can test and explain.", href: "/blog/ai-career-kaise-shuru-kare-beginners-roadmap-2026-hindi" },
    { title: "From exam preparation to IT", detail: "Explain a study gap and show what you can do today.", href: "/blog/sarkari-naukri-chhod-it-job-kaise-paye-2026-hindi" },
    { title: "From RF engineering to GenAI", detail: "Use troubleshooting skills to catch an invoice mix-up in an automation workflow.", href: "/blog/from-rf-engineer-to-genai-engineer-career-switch" },
    { title: "Agentic AI engineer roadmap", detail: "Test an agent against simple rules and decide when a human should review its work.", href: "/blog/agentic-ai-engineer-roadmap-2026" },
    { title: "AI engineer salaries in the US and India", detail: "Convert annual pay to rupees and compare the salary ranges for five tech roles.", href: "/blog/ai-engineer-salary-2026-usa-vs-india" },
  ].filter(path => published.has(path.href.slice("/blog/".length)));

  const visibleStaticPosts = latestPosts.slice(0, Math.max(0, 6 - latestCmsPosts.length));
  const visiblePostsCount = latestCmsPosts.length + visibleStaticPosts.length;

  return (
    <div className="space-y-12 sm:space-y-16">
      <section className="home-hero" aria-labelledby="home-title">
        <div className="home-hero__content">
          <p className="home-hero__eyebrow">{tr("homeEyebrow")}</p>
          <h1 id="home-title" className="headline-font mt-5 text-4xl font-semibold leading-[1.24] tracking-tight sm:text-5xl xl:text-6xl">{tr("homeTitle")}</h1>
          <p className="mt-5 max-w-xl text-base leading-8 text-white/85 sm:text-lg">{tr("homeP1")}</p>
          <div className="mt-7 flex flex-wrap items-center gap-5">
            <Link href="#paths" className="path-button">{"Choose your path"} <span aria-hidden="true">↓</span></Link>
            <Link href="/about" className="text-sm font-semibold underline underline-offset-4">{"My move from RPA to GenAI"} ↗</Link>
          </div>
        </div>
        <aside className="home-hero__aside">
          <p className="text-xs font-bold tracking-widest text-[#d6f36a]">{"PORTFOLIO PROJECT · 01"}</p>
          <h2 className="mt-4 text-2xl font-semibold leading-snug">{"Can your AI read an invoice?"}</h2>
          <ol className="mt-3 text-sm leading-6 text-white/90">
            {(["Create five sample invoices in different layouts.", "Extract the invoice number, date and total as JSON.", "Check all 15 values and document one failure."]).map((item,i) =>
              <li key={item} className="flex gap-3"><span className="step">0{i+1}</span>{item}</li>)}
          </ol>
          <Link className="exercise-link" href="/invoice-ai-project">{"See sample data and scoring"} →</Link>
        </aside>
      </section>

      <section id="paths" className="space-y-6">
        <SectionHeading
          eyebrow={"Start with your situation"}
          title={"Find the guide for your next step"}
          description={"Start with a role, a career change or a project you want to build."}
        />
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {careerPaths.map((path, index) => (
            <Link key={path.href} href={path.href} className="career-path-card">
              <span className="career-path-card__number">0{index + 1}</span>
              <h3 className="mt-5 text-base font-bold leading-6 text-[color:var(--text-primary)]">{path.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-6 text-[color:var(--text-secondary)]">{path.detail}</p>
              <span className="mt-5 text-sm font-bold text-[color:var(--accent)]">{"Read the guide"} <span aria-hidden="true">→</span></span>
            </Link>
          ))}
        </div>
      </section>

      <section id="blogs" className="space-y-6">
        <SectionHeading
          eyebrow={tr("homeBlogEyebrow")}
          title={tr("homeBlogTitle")}
          description={tr("homeBlogDesc")}
        />
        <div className="blog-card-grid blog-content-lock">
          {latestCmsPosts.map((post) => <CmsPostCard key={post.slug} post={post} />)}
          {visibleStaticPosts.map((post) => <PostCard key={post.slug} post={post} />)}
        </div>
        {totalPosts > visiblePostsCount ? (
          <div className="flex justify-center pt-2">
            <Link href="/blog" className="inline-flex min-h-12 items-center rounded-full border border-[color:var(--border)] bg-[color:var(--surface)] px-6 py-3 text-sm font-bold text-[color:var(--text-primary)] transition hover:border-[color:var(--accent)] hover:text-[color:var(--accent)]">
              {tr("homeViewAll", { count: totalPosts })}
            </Link>
          </div>
        ) : null}
      </section>

      {canSend ? <section id="query" className="grid gap-8 rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-6 sm:grid-cols-[.85fr_1.15fr] sm:p-9">
        <div>
          <p className="eyebrow">{tr("queryEyebrow")}</p>
          <h2 className="headline-font mt-4 text-2xl font-semibold leading-tight tracking-tight text-[color:var(--text-primary)] sm:text-3xl">{tr("queryTitle")}</h2>
          <p className="mt-3 text-sm leading-7 text-[color:var(--text-secondary)]">{tr("queryDesc")}</p>
          <p className="mt-4 text-xs leading-5 text-[color:var(--text-muted)]">{"Do not include private or confidential information."}</p>
        </div>
        <div>
          {showSentMessage ? <p className="mb-4 rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-800">{tr("querySuccess")}</p> : null}
          <QueryForm />
        </div>
      </section> : (
        <section id="query" className="mx-auto max-w-3xl">
          <h2 className="headline-font mb-5 text-3xl font-semibold">{"GenAI career questions"}</h2>
          {([
            ["What should I learn before building an AI agent?", "Write a Python script that reads JSON, calls an API and handles a timeout. Test it with missing and malformed data before adding a model."],
            ["How can I show experience as a fresher?", "Show one working demo, a small test set and a failure you fixed. In your README, explain how you scored the result and where a person must review it."],
            ["Which automation skills transfer to GenAI?", "Process mapping, exception handling and validation all transfer. Keep exact checks in code and test a model on the inputs that vary, such as invoice layouts."]
          ]).map(([q,answer]) => <details key={q} className="border-t border-black/15 py-5"><summary className="cursor-pointer font-semibold">{q}</summary><p className="mt-3 leading-7">{answer}</p></details>)}
          <Link className="font-semibold underline" href="/invoice-ai-project">{"Try the invoice project"} →</Link>
        </section>
      )}
    </div>
  );
}
