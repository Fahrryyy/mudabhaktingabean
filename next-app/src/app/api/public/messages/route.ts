import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { apiError } from "@/lib/errors/api";
import { messageSchema } from "@/lib/validations/content";
import { submitMessage } from "@/services/messages";

export async function POST(request: Request) {
  try {
    const parsed = messageSchema.parse(await request.json());
    if (parsed.website) return NextResponse.json({ ok: true }, { status: 201 });
    return NextResponse.json({ data: await submitMessage(parsed) }, { status: 201 });
  } catch (error) { return apiError(error); }
}

export async function GET() {
  try {
    const supabase = await createSupabaseServerClient();
    const { data, error } = await supabase.from("messages").select("id, name, origin, message, created_at").eq("status", "approved").order("created_at", { ascending: false });
    if (error) throw error;
    return NextResponse.json({ data });
  } catch (error) { return apiError(error); }
}
