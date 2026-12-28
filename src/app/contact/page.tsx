import type { Metadata } from "next";
import { ContactPageUi } from "@/components/contact-page-ui";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact PixMorphy with feedback or suggested corrections.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <ContactPageUi canSend={Boolean(process.env.WEB3FORMS_ACCESS_KEY || process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || process.env.TELEGRAM_BOT_TOKEN)} />
    </main>
  );
}
