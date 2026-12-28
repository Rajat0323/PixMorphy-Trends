import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = {
  title: "RPA से GenAI तक मेरा सफ़र",
  description:
    "PixMorphy — भारतीय छात्रों के लिए करियर, तकनीक और AI पर व्यावहारिक हिंदी मार्गदर्शन।",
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
          title="RPA से GenAI तक मेरा सफ़र"
          description="मैं रजत गुप्ता हूँ। मैंने RPA डेवलपर के रूप में शुरुआत की और अब GenAI इंजीनियर के रूप में काम करता हूँ।"
        />
        <div className="mt-8 grid gap-5 text-base leading-8 text-[color:var(--text-secondary)]">
          <p>मैंने इनवॉइस प्रोसेसिंग पर काम किया है। एक ही फ़ाइल में कई बिल हों तो पहले उन्हें अलग करना पड़ता है। उसके बाद एक ज़रूरी सवाल है कि हर रकम सही बिल और सही सप्लायर के साथ जुड़ी है या नहीं।</p>
          <p>इसी तरह की समस्या से आप भी शुरुआत कर सकते हैं। <Link className="underline" href="/invoice-ai-project">पाँच सैंपल बिल वाले अभ्यास</Link> में आप मॉडल के जवाब को जाँचेंगे और तय करेंगे कि कौन से बिल इंसान को देखने चाहिए। यह सीखने के लिए बनाया गया उदाहरण है। इसमें किसी ग्राहक का डेटा नहीं है।</p>
          <p>PixMorphy पर मैं अपना अनुभव, अभ्यास और सार्वजनिक स्रोतों पर आधारित वेतन की जानकारी अलग रखता हूँ। किसी एक व्यक्ति की सैलरी पूरे बाज़ार का औसत नहीं होती।</p>
          <p lang="en">I’m Rajat Gupta, a GenAI engineer with a background in robotic process automation. I write for students and engineers changing careers. Start with the <Link className="underline" href="/blog">career guides</Link> or try the invoice project and bring your results to an interview.</p>
          <p>
            Suggestions or corrections ke liye{" "}
            <Link href="/contact" className="text-[color:var(--accent)]">
              contact page
            </Link>{" "}
            or use the query form on the home page.
          </p>
        </div>
      </div>
    </main>
  );
}
