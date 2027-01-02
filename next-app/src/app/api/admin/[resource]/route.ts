import { NextRequest, NextResponse } from "next/server";
import { requireStaff } from "@/lib/auth/guards";
import { apiError } from "@/lib/errors/api";
import type { ContentResource } from "@/types/content";
import { listResource, createResource, updateResource, deleteResource } from "@/services/content";
import { programSchema, articleSchema, eventSchema, gallerySchema, galleryImageSchema, videoSchema, settingsSchema } from "@/lib/validations/content";

const schemas = { programs: programSchema, articles: articleSchema, events: eventSchema, galleries: gallerySchema, gallery_images: galleryImageSchema, featured_videos: videoSchema, site_settings: settingsSchema };

export async function GET(request: NextRequest, context: { params: Promise<{ resource: string }> }) {
  try {
    const { resource } = await context.params;
    if (!(resource in schemas)) return NextResponse.json({ error: "Not found" }, { status: 404 });
    await requireStaff(resource === "site_settings" ? "admin" : undefined);
    const url = new URL(request.url);
    const year = url.searchParams.get("year");
    const data = await listResource(resource as ContentResource, { year: year ? Number(year) : undefined });
    return NextResponse.json({ data });
  } catch (error) { return apiError(error); }
}

export async function POST(request: NextRequest, context: { params: Promise<{ resource: string }> }) {
  try {
    const { resource } = await context.params;
    if (!(resource in schemas)) return NextResponse.json({ error: "Not found" }, { status: 404 });
    await requireStaff(resource === "site_settings" ? "admin" : undefined);
    const payload = schemas[resource as keyof typeof schemas].parse(await request.json());
    const data = await createResource(resource as ContentResource, payload);
    return NextResponse.json({ data }, { status: 201 });
  } catch (error) { return apiError(error); }
}

export async function PATCH(request: NextRequest, context: { params: Promise<{ resource: string }> }) {
  try {
    const { resource } = await context.params;
    if (!(resource in schemas)) return NextResponse.json({ error: "Not found" }, { status: 404 });
    await requireStaff(resource === "site_settings" ? "admin" : undefined);
    const id = new URL(request.url).searchParams.get("id");
    if (!id) return NextResponse.json({ error: "id is required" }, { status: 400 });
    const payload = schemas[resource as keyof typeof schemas].partial().parse(await request.json());
    const data = await updateResource(resource as ContentResource, id, payload);
    return NextResponse.json({ data });
  } catch (error) { return apiError(error); }
}

export async function DELETE(request: NextRequest, context: { params: Promise<{ resource: string }> }) {
  try {
    const { resource } = await context.params;
    if (!(resource in schemas)) return NextResponse.json({ error: "Not found" }, { status: 404 });
    await requireStaff(resource === "site_settings" ? "admin" : undefined);
    const id = new URL(request.url).searchParams.get("id");
    if (!id) return NextResponse.json({ error: "id is required" }, { status: 400 });
    await deleteResource(resource as ContentResource, id);
    return new NextResponse(null, { status: 204 });
  } catch (error) { return apiError(error); }
}
