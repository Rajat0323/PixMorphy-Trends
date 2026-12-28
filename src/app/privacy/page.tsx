import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "How PixMorphy uses analytics, cookies and information you share when contacting us.",
  alternates: {
    canonical: "/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="rounded-[32px] border border-[color:var(--border)] bg-white p-6 shadow-[0_18px_42px_rgba(15,23,42,0.06)] sm:p-8">
        <SectionHeading
          as="h1"
          eyebrow="Privacy policy"
          title="How we handle your information"
          description="What we collect and how you can manage cookies."
        />
        <div className="mt-8 space-y-5 text-sm leading-8 text-[color:var(--text-secondary)] sm:text-base">
          <p>PixMorphy uses Google Analytics to understand site performance and how readers use our content. We review these trends in aggregate.</p>
          <p>The corrections form stores your message and submission time in our private editorial inbox. It does not ask for a name or email address. Messages older than 30 days are deleted when the inbox next receives a message or is opened. We do not sell personal data.</p>
          <p>Third-party advertising providers may use cookies if we enable their services. You can manage cookies in your browser settings.</p>
          <p>For questions, visit our <Link href="/contact" className="underline">contact page</Link> or read the <Link href="/disclaimer" className="underline">disclaimer</Link>.</p>
        </div>
      </div>
    </main>
  );
}
