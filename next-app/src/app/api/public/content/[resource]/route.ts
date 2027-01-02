import { NextRequest, NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { apiError } from "@/lib/errors/api";

const resources = new Set(["programs", "articles", "events", "galleries", "featured_videos"]);

export async function GET(request: NextRequest, context: { params: Promise<{ resource: string }> }) {
  try {
    const { resource } = await context.params;
    if (!resources.has(resource)) return NextResponse.json({ error: "Not found" }, { status: 404 });
    const url = new URL(request.url);
    const supabase = await createSupabaseServerClient();
    let query = supabase.from(resource).select("*").eq("status", "published");
    const year = url.searchParams.get("year");
    if (year && (resource === "galleries" || resource === "featured_videos")) query = query.eq("year", Number(year));
    const { data, error } = await query;
    if (error) throw error;
    return NextResponse.json({ data });
  } catch (error) { return apiError(error); }
}
