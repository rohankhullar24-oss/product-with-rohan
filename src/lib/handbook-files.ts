import { createAdminClient } from "@/lib/supabase/admin";

// The paid Handbook files live in a private Supabase Storage bucket, not in
// the public repo. Only the server (service-role key) can read them, and only
// after a payment is verified in the route that calls this.
export const HANDBOOK_BUCKET = "handbook-files";

export async function readHandbookFile(filename: string): Promise<Buffer> {
  const { data, error } = await createAdminClient()
    .storage.from(HANDBOOK_BUCKET)
    .download(filename);
  if (error || !data) {
    throw new Error(`Handbook file ${filename} not found in storage: ${error?.message ?? "no data"}`);
  }
  return Buffer.from(await data.arrayBuffer());
}
