import { NextRequest, NextResponse } from "next/server";
import { requireStaff } from "@/lib/auth/guards";
import { moderationSchema } from "@/lib/validations/content";
import { moderateMessage } from "@/services/messages";
import { apiError } from "@/lib/errors/api";

export async function PATCH(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  try {
    const staff = await requireStaff("admin");
    const { id } = await context.params;
    const { status } = moderationSchema.parse(await request.json());
    const data = await moderateMessage(id, status, staff.profile.id);
    return NextResponse.json({ data });
  } catch (error) { return apiError(error); }
}
