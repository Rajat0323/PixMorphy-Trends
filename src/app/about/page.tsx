import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = {
  title: "My journey from RPA to GenAI",
  description:
    "Rajat Gupta shares how his experience in robotic process automation shapes the GenAI projects and career advice he writes for students.",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="rounded-[32px] border border-[color:var(--border)] bg-white p-6 shadow-[0_18px_42px_rgba(15,23,42,0.06)] sm:p-8">
        <SectionHeading
          as="h1"
          eyebrow="PixMorphy"
          title="My journey from RPA to GenAI"
          description="I’m Rajat Gupta. I started as an RPA developer and now work as a GenAI engineer."
        />
        <div className="mt-8 grid gap-5 text-base leading-8 text-[color:var(--text-secondary)]">
          <p>When I worked on invoice processing, a single file could contain several bills. Splitting the file was only the first step. I also had to check that each amount belonged to the right invoice and supplier.</p>
          <p>That problem inspired the <Link className="underline" href="/invoice-ai-project">five-invoice project</Link>. You can test a model against known answers and decide which bills need human review. The examples use fictional data.</p>
          <p>I write for students and engineers changing careers. I distinguish my own experience from practice exercises and published salary research. One person’s pay is a poor guide to the entire market.</p>
          <p>
            <Link href="/#query" className="underline">Career questions and answers →</Link>
          </p>
        </div>
      </div>
    </main>
  );
}
