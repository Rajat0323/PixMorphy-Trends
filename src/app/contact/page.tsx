import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { inbox } from "@/lib/editorial-inbox";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact PixMorphy with feedback or suggested corrections.",
  alternates: {
    canonical: "/contact",
  },
};

async function submit(form: FormData) {
  "use server";
  const message = String(form.get("message") ?? "").trim();
  if (form.get("website") || message.length < 12 || message.length > 1600) redirect("/contact?result=invalid");
  let result = "retry";
  try {
    const sql = await inbox();
    const saved = await sql`INSERT INTO pix_editorial_feedback(message)
      SELECT ${message} WHERE
      (SELECT count(*) FROM pix_editorial_feedback WHERE created_at > now() - interval '1 minute') < 15
      AND NOT EXISTS (SELECT 1 FROM pix_editorial_feedback WHERE message = ${message} AND created_at > now() - interval '1 day')
      RETURNING id`;
    result = saved.length ? "received" : "limited";
  } catch { result = "retry"; }
  redirect("/contact?result=" + result);
}

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ result?: string }> }) {
  const { result } = await searchParams;
  const notices: Record<string, string> = {
    received: "Thank you. Your message is in the editorial inbox.",
    limited: "A duplicate or too many messages arrived. Please try again later if needed.",
    invalid: "Enter a message between 12 and 1,600 characters.",
    retry: "Your message could not be saved. Please try again later.",
  };
  return (
    <main className="mx-auto w-full max-w-2xl px-5 py-12">
      <h1 className="headline-font text-4xl font-semibold">Contact PixMorphy</h1>
      <p className="my-5 leading-7">Suggest a correction or a topic for a future guide. For corrections, include the page title, the sentence and a source we can check.</p>
      <p className="mb-5 text-sm">This form is anonymous. Leave out personal or confidential details. Editors can review your message but cannot reply directly.</p>
      {result && Object.hasOwn(notices, result) && <p role="status" className="mb-4 rounded-xl border p-4">{notices[result]}</p>}
      <form action={submit} className="grid gap-4">
        <input type="hidden" name="website" defaultValue="" />
        <label htmlFor="message" className="font-semibold">Editorial feedback</label>
        <textarea id="message" name="message" minLength={12} maxLength={1600} required rows={7} className="w-full rounded-lg border border-slate-400 p-4" />
        <button className="justify-self-start rounded-full bg-slate-900 px-6 py-3 font-semibold text-white">Send feedback</button>
      </form>
    </main>
  );
}
