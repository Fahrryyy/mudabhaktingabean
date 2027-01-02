import { createSupabaseServerClient } from "@/lib/supabase/server";

export type StaffRole = "admin" | "editor";

export async function getCurrentStaff() {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;
  const { data: profile } = await supabase.from("admin_profiles").select("id, full_name, role, is_active").eq("id", user.id).maybeSingle();
  if (!profile?.is_active || (profile.role !== "admin" && profile.role !== "editor")) return null;
  return { user, profile: profile as { id: string; full_name: string; role: StaffRole; is_active: boolean } };
}

export async function requireStaff(role?: StaffRole) {
  const staff = await getCurrentStaff();
  if (!staff) throw new Error("UNAUTHORIZED");
  if (role && staff.profile.role !== role && staff.profile.role !== "admin") throw new Error("FORBIDDEN");
  return staff;
}
