import type { supabaseAdmin } from "@/integrations/supabase/client.server";

// Check the columns used to recover a submission after a lost response.
// HEAD validates the projection without returning a contact, even on a populated table.
export async function contactSchemaReady(db: Pick<typeof supabaseAdmin, "from">): Promise<boolean> {
  const { error, status } = await db
    .from("contacts")
    .select("id, created_at, source, submission_key", { head: true })
    .limit(1)
    .abortSignal(AbortSignal.timeout(3_500));
  return error === null && status >= 200 && status < 300;
}
