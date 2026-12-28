import "server-only";
import { cmsDb } from "./cms-db";

export async function inbox() {
  const sql = cmsDb();
  await sql`CREATE TABLE IF NOT EXISTS pix_editorial_feedback (
    id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    created_at timestamptz NOT NULL DEFAULT now(),
    message text NOT NULL CHECK (length(message) BETWEEN 12 AND 1600)
  )`;
  await sql`DELETE FROM pix_editorial_feedback WHERE created_at < now() - interval '30 days'`;
  return sql;
}
