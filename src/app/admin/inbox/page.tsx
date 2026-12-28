import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/cms-auth";
import { inbox } from "@/lib/editorial-inbox";

export const dynamic = "force-dynamic";

export default async function Inbox() {
  if (!await isAdmin()) redirect("/admin/login");
  const sql = await inbox();
  const rows = await sql`SELECT id, created_at, message FROM pix_editorial_feedback ORDER BY id DESC LIMIT 200`;
  return <main className="mx-auto max-w-3xl px-5 py-10">
    <h1 className="text-3xl font-bold">Editorial inbox</h1>
    <p className="my-4">Latest 200 messages from the past 30 days</p>
    {!rows.length && <p>No messages yet.</p>}
    {rows.map(row => <article className="my-4 rounded-xl border p-5" key={String(row.id)}>
      <time>{new Date(String(row.created_at)).toUTCString()}</time>
      <p className="mt-3 whitespace-pre-wrap break-words">{String(row.message)}</p>
    </article>)}
  </main>;
}
