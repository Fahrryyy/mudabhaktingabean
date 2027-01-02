import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function submitMessage(payload: { name: string; origin?: string | null; message: string }) {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.from("messages").insert({ ...payload, status: "pending", reviewed_by: null, reviewed_at: null }).select("id, status, created_at").single();
  if (error) throw error;
  return data;
}

export async function moderateMessage(id: string, status: "approved" | "rejected", reviewerId: string) {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.from("messages").update({ status, reviewed_by: reviewerId, reviewed_at: new Date().toISOString() }).eq("id", id).select().single();
  if (error) throw error;
  return data;
}
