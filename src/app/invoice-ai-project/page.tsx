import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/data/content";

const title = "GenAI Invoice Extraction Project for Beginners";
const description = "Build an invoice extractor with five fictional bills. Test JSON output, score 15 fields and explain a review rule in your portfolio.";
export const metadata: Metadata = {
  title, description,
  alternates: { canonical: "/invoice-ai-project" },
  openGraph: { title, description, url: siteConfig.url + "/invoice-ai-project", type: "article", locale: "en_IN", siteName: siteConfig.name, images: [{ url: `${siteConfig.url}/icon?size=512`, width: 512, height: 512, alt: "PixMorphy logo" }], },
  twitter: { card: "summary", title, description, images: [`${siteConfig.url}/icon?size=512`] },
};

const samples = [
  ["Bill IN-01 · 2 Jan 2026 · Total ₹350", "IN-01", "2026-01-02", 350],
  ["₹1,200 due · Ref IN-02 · 2026/01/03", "IN-02", "2026-01-03", 1200],
  ["04 Jan 2026 | Invoice IN-03 | Subtotal ₹500 | Tax ₹90 | Total ₹590", "IN-03", "2026-01-04", 590],
  ["Invoice IN-04 · Total ₹840 · 5 January 2026", "IN-04", "2026-01-05", 840],
  ["Issue date 6 Jan 2026 · Due 20 Jan 2026 · Bill IN-05 · Total missing", "IN-05", "2026-01-06", null],
] as const;

export default function InvoiceProject() {
  return (
    <main lang="en" className="mx-auto max-w-3xl px-5 py-12 text-base leading-8">
      <Link href="/" className="eyebrow">← PixMorphy / Portfolio lab</Link>
      <h1 className="headline-font mt-6 text-4xl font-semibold leading-tight sm:text-5xl">{title}</h1>
      <p className="mt-5">Extract three fields from five sample invoices. How will you keep the model from guessing when a total is missing?</p>
      <p className="mt-4">An invoice can contain two dates and three amounts. A model can produce valid JSON and still pick the wrong number. This exercise tests whether it can tell the difference.</p>
      <h2 className="mt-9 text-2xl font-bold">1. Predict before checking the answers</h2>
      <p className="my-4">Use any text model you already have access to. Paste this prompt and one fictional invoice at a time. Keep the answers hidden. Never paste customer invoices into a public chatbot.</p>
      <blockquote className="rounded-2xl bg-[#173b32] p-6 text-white">Return only JSON with invoice_id (string), issue_date (YYYY-MM-DD) and total_inr (number). Use the final total including tax. Never substitute the due date for the issue date. Return null for each missing field.</blockquote>
      <ol className="mt-5 list-decimal space-y-2 pl-6">{samples.map(([input,id]) => <li key={id}>{input}</li>)}</ol>
      <details className="mt-6 rounded-xl border border-black/15 bg-white p-4">
        <summary className="cursor-pointer font-bold">Reveal the five expected results</summary>
        {samples.map(([,id,date,total]) => <pre key={id} className="mt-3 whitespace-pre-wrap break-words border-t border-black/10 pt-3 text-sm">{JSON.stringify({invoice_id:id,issue_date:date,total_inr:total},null,2)}</pre>)}
      </details>
      <h2 className="mt-9 text-2xl font-bold">2. Score the fields and the invoices</h2>
      <p className="mt-3">Give one point per exact field match. A missing key earns zero. An explicit null earns a point only when the expected value is null. Invalid JSON earns zero for the entire invoice.</p>
      <p className="mt-3">For example, if the only error is ₹500 instead of ₹590 on IN-03, the field score is 14/15 (93.3%). Only 4/5 invoices are fully correct (80%). A payment workflow needs that second number.</p>
      <h2 className="mt-9 text-2xl font-bold">3. Show your engineering decision</h2>
      <p className="mt-3">Route missing totals to a reviewer, even when the model correctly returns null. Test a sixth invoice with a discount. Save your prompt, model name, date, expected JSON, actual output and review decision in a README. Explain what changed on the sixth example. Five practice cases cannot establish production accuracy.</p>
      <p className="mt-6">Next, apply the same scoring method to a chatbot. <Link className="underline" href="/blog/rag-evaluation-for-beginners">Test retrieval with five questions</Link>.</p>
      <div className="mt-10 flex flex-wrap gap-6 border-t border-black/15 pt-6 font-bold"><Link className="underline" href="/blog/ai-career-kaise-shuru-kare-beginners-roadmap-2026-hindi">AI learning roadmap →</Link><Link className="underline" href="/#query">Career questions →</Link></div>
    </main>
  );
}
