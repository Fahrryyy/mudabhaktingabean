import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { ContentResource } from "@/types/content";

export async function listResource(resource: ContentResource, params: { published?: boolean; year?: number } = {}) {
  const supabase = await createSupabaseServerClient();
  let query = supabase.from(resource).select("*");
  if (params.published) query = query.eq("status", "published");
  if (params.year !== undefined && (resource === "galleries" || resource === "featured_videos")) query = query.eq("year", params.year);
  const { data, error } = await query;
  if (error) throw error;
  return data;
}

export async function createResource(resource: ContentResource, payload: Record<string, unknown>) {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.from(resource).insert(payload).select().single();
  if (error) throw error;
  return data;
}

export async function updateResource(resource: ContentResource, id: string, payload: Record<string, unknown>) {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.from(resource).update(payload).eq("id", id).select().single();
  if (error) throw error;
  return data;
}

export async function deleteResource(resource: ContentResource, id: string) {
  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.from(resource).delete().eq("id", id);
  if (error) throw error;
}
