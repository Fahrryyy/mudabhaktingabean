import { NextRequest, NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { requireStaff } from "@/lib/auth/guards";
import { apiError } from "@/lib/errors/api";

const allowed = new Set(["image/jpeg", "image/png", "image/webp"]);
const maxBytes = 10 * 1024 * 1024;
const pathPattern = /^(gallery|videos)\/(19|20|21)\d{2}\/[a-z0-9][a-z0-9/_-]*\.(jpg|jpeg|png|webp)$/i;

function decodeFile(value: unknown) {
  if (typeof value !== "string" || !value || value.length > Math.ceil(maxBytes * 1.4)) throw new Error("Invalid file payload");
  const buffer = Buffer.from(value, "base64");
  if (!buffer.length || buffer.length > maxBytes) throw new Error("File too large or empty");
  return buffer;
}

function detectType(buffer: Buffer) {
  if (buffer.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))) return "image/png";
  if (buffer.subarray(0, 3).equals(Buffer.from([255, 216, 255]))) return "image/jpeg";
  if (buffer.subarray(0, 4).toString() === "RIFF" && buffer.subarray(8, 12).toString() === "WEBP") return "image/webp";
  return "application/octet-stream";
}

export async function POST(request: NextRequest) {
  try {
    const staff = await requireStaff();
    const body = await request.json();
    const path = typeof body.path === "string" ? body.path : "";
    const contentType = typeof body.contentType === "string" ? body.contentType : "";
    if (!pathPattern.test(path) || !allowed.has(contentType)) return NextResponse.json({ error: "Invalid media type or path" }, { status: 400 });
    const buffer = decodeFile(body.file);
    if (detectType(buffer) !== contentType) return NextResponse.json({ error: "File content does not match MIME type" }, { status: 400 });
    const supabase = await createSupabaseServerClient();
    const { error } = await supabase.storage.from("public-media").upload(path, buffer, { upsert: false, contentType, cacheControl: "31536000" });
    if (error) throw error;
    return NextResponse.json({ path, uploadedBy: staff.profile.id }, { status: 201 });
  } catch (error) { return apiError(error); }
}

export async function DELETE(request: NextRequest) {
  try {
    await requireStaff();
    const path = new URL(request.url).searchParams.get("path") ?? "";
    if (!pathPattern.test(path)) return NextResponse.json({ error: "Invalid media path" }, { status: 400 });
    const supabase = await createSupabaseServerClient();
    const refs = await Promise.all([
      supabase.from("gallery_images").select("id").eq("storage_path", path).limit(1),
      supabase.from("galleries").select("id").eq("storage_path", path).limit(1),
      supabase.from("featured_videos").select("id").or(`media_storage_path.eq.${path},thumbnail_storage_path.eq.${path}`).limit(1),
    ]);
    if (refs.some(({ data }) => (data?.length ?? 0) > 0)) return NextResponse.json({ error: "Media is still referenced by content" }, { status: 409 });
    const { error } = await supabase.storage.from("public-media").remove([path]);
    if (error) throw error;
    return NextResponse.json({ ok: true });
  } catch (error) { return apiError(error); }
}
