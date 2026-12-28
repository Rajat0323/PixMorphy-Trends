"use client";

import Link from "next/link";
import type { Post } from "@/data/content";
import type { CmsPostPreview } from "@/data/types";
import { CmsPostCard } from "@/components/cms-post-card";
import { QueryForm } from "@/components/query-form";
import { PostCard } from "@/components/post-card";
import { SectionHeading } from "@/components/section-heading";
import { useLocale } from "@/lib/i18n/locale-provider";

type HomePageUiProps = {
  latestPosts: Post[];
  latestCmsPosts: CmsPostPreview[];
  totalPosts: number;
  canSend: boolean;
  showSentMessage: boolean;
};

export function HomePageUi({ latestPosts, latestCmsPosts, totalPosts, canSend, showSentMessage }: HomePageUiProps) {
  const { tr, locale } = useLocale();
  const careerPaths = locale === "en"
    ? [
        { title: "I'm choosing a first role", detail: "Compare entry-level paths and choose a practical starting point.", href: "/blog/btech-fresher-ai-career-strategy-2025-2026-hindi" },
        { title: "I want to learn applied AI", detail: "Build foundations, then make and evaluate a small project.", href: "/blog/ai-career-kaise-shuru-kare-beginners-roadmap-2026-hindi" },
        { title: "I'm returning after a study gap", detail: "Explain the gap honestly and show current, relevant skills.", href: "/blog/sarkari-naukri-chhod-it-job-kaise-paye-2026-hindi" },
        { title: "I'm comparing pay and roles", detail: "Read salary research carefully and compare complete offers.", href: "/blog/ai-engineer-salary-india-2026-real-journey" },
      ]
    : [
        { title: "पहली नौकरी चुननी है", detail: "शुरुआती भूमिकाओं को समझें और व्यावहारिक शुरुआत चुनें।", href: "/blog/btech-fresher-ai-career-strategy-2025-2026-hindi" },
        { title: "Applied AI सीखना है", detail: "बुनियाद से शुरू करें, फिर छोटा प्रोजेक्ट बनाएँ और जाँचें।", href: "/blog/ai-career-kaise-shuru-kare-beginners-roadmap-2026-hindi" },
        { title: "पढ़ाई के बाद काम पर लौटना है", detail: "Gap को ईमानदारी से समझाएँ और आज के कौशल दिखाएँ।", href: "/blog/sarkari-naukri-chhod-it-job-kaise-paye-2026-hindi" },
        { title: "वेतन और भूमिकाएँ समझनी हैं", detail: "Salary guide को संदर्भ की तरह पढ़ें और पूरे offer की तुलना करें।", href: "/blog/ai-engineer-salary-india-2026-real-journey" },
      ];

  const switchGuide = latestCmsPosts.find(post => post.slug === "from-rf-engineer-to-genai-engineer-career-switch");
  if (switchGuide) {
    careerPaths[2] = {
      title: locale === "en" ? "I’m switching to GenAI" : "मुझे GenAI में करियर बदलना है",
      detail: locale === "en" ? "Follow an RF engineer’s transition and identify skills you can reuse." : "एक RF इंजीनियर के सफ़र से समझें कि पुरानी स्किल नए काम में कैसे लगाएँ।",
      href: `/blog/${switchGuide.slug}`,
    };
  }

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
            <Link href="#paths" className="path-button">{locale === "en" ? "Choose your path" : "अपना रास्ता चुनें"} <span aria-hidden="true">↓</span></Link>
            <Link href="/about" className="text-sm font-semibold underline underline-offset-4">{locale === "en" ? "My move from RPA to GenAI" : "RPA से GenAI तक मेरा सफ़र"} ↗</Link>
          </div>
        </div>
        <aside className="home-hero__aside">
          <p className="text-xs font-bold tracking-widest text-[#d6f36a]">{locale === "en" ? "PORTFOLIO PROJECT · 01" : "पोर्टफोलियो प्रोजेक्ट · 01"}</p>
          <h2 className="mt-4 text-2xl font-semibold leading-snug">{locale === "en" ? "Can your AI read an invoice?" : "क्या आपका AI बिल पढ़ सकता है?"}</h2>
          <ol className="mt-3 text-sm leading-6 text-white/90">
            {(locale === "en" ? ["Create five sample invoices in different layouts.", "Extract the invoice number, date and total as JSON.", "Check all 15 values and document one failure."] : ["अलग-अलग फ़ॉर्मैट में पाँच नकली बिल बनाएँ।", "बिल नंबर, तारीख और कुल रकम JSON में निकालें।", "सभी 15 जवाब जाँचें और एक गलती की वजह लिखें।"]).map((item,i) =>
              <li key={item} className="flex gap-3"><span className="step">0{i+1}</span>{item}</li>)}
          </ol>
          <Link className="exercise-link" href="/invoice-ai-project">{locale === "en" ? "See sample data and scoring" : "उदाहरण और स्कोरिंग देखें"} →</Link>
        </aside>
      </section>

      <section id="paths" className="space-y-6">
        <SectionHeading
          eyebrow={locale === "en" ? "Start with your situation" : "अपनी स्थिति से शुरुआत करें"}
          title={locale === "en" ? "Find the guide for your next step" : "अपने अगले कदम के लिए गाइड चुनें"}
          description={locale === "en" ? "Career advice works best when it fits your starting point. Choose a path and move at a pace you can sustain." : "करियर की सलाह तभी काम आती है जब वह आपकी शुरुआत से मेल खाए। अपना रास्ता चुनें और अपनी गति से आगे बढ़ें।"}
        />
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {careerPaths.map((path, index) => (
            <Link key={path.href} href={path.href} className="career-path-card">
              <span className="career-path-card__number">0{index + 1}</span>
              <h3 className="mt-5 text-base font-bold leading-6 text-[color:var(--text-primary)]">{path.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-6 text-[color:var(--text-secondary)]">{path.detail}</p>
              <span className="mt-5 text-sm font-bold text-[color:var(--accent)]">{locale === "en" ? "Read the guide" : "गाइड पढ़ें"} <span aria-hidden="true">→</span></span>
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
          <p className="mt-4 text-xs leading-5 text-[color:var(--text-muted)]">{locale === "en" ? "Do not include private or confidential information." : "निजी या गोपनीय जानकारी न भेजें।"}</p>
        </div>
        <div>
          {showSentMessage ? <p className="mb-4 rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-800">{tr("querySuccess")}</p> : null}
          <QueryForm />
        </div>
      </section> : (
        <section id="query" className="mx-auto max-w-3xl">
          <h2 className="headline-font mb-5 text-3xl font-semibold">{locale === "en" ? "GenAI career questions" : "GenAI करियर से जुड़े सवाल"}</h2>
          {(locale === "en" ? [
            ["What should I learn before building an AI agent?", "Write a Python script that reads JSON, calls an API and handles a timeout. Test it with missing and malformed data before adding a model."],
            ["How can I show experience as a fresher?", "Show one working demo, a small test set and a failure you fixed. In your README, explain how you scored the result and where a person must review it."],
            ["Which automation skills transfer to GenAI?", "Process mapping, exception handling and validation all transfer. Keep exact checks in code and test a model on the inputs that vary, such as invoice layouts."]
          ] : [
            ["AI एजेंट बनाने से पहले क्या सीखूँ?", "Python में ऐसा प्रोग्राम लिखें जो JSON पढ़े, API कॉल करे और टाइमआउट संभाले। मॉडल जोड़ने से पहले अधूरे और गलत डेटा के साथ इसे जाँचें।"],
            ["फ्रेशर अपने काम का सबूत कैसे दे?", "एक चलता हुआ डेमो, कुछ टेस्ट केस और एक ऐसी गलती दिखाएँ जो आपने सुधारी हो। README में लिखें कि आपने नतीजे कैसे जाँचे और इंसान की ज़रूरत कहाँ पड़ी।"],
            ["RPA की कौन सी स्किल GenAI में काम आती है?", "प्रक्रिया समझना, गलतियाँ संभालना और नतीजे जाँचना। तय नियम कोड में रखें। अलग-अलग फ़ॉर्मैट वाले बिल पढ़ने जैसे काम पर मॉडल को परखें।"]
          ]).map(([q,answer]) => <details key={q} className="border-t border-black/15 py-5"><summary className="cursor-pointer font-semibold">{q}</summary><p className="mt-3 leading-7">{answer}</p></details>)}
          <Link className="font-semibold underline" href="/invoice-ai-project">{locale === "en" ? "Try the invoice project" : "बिल वाला प्रोजेक्ट आज़माएँ"} →</Link>
        </section>
      )}
    </div>
  );
}
