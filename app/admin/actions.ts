"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

async function requireAdmin() {
  const supabase = await createClient();
  if (!supabase) throw new Error("Not configured");
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("Not authenticated");
  const { data: profile } = await supabase.from("profiles").select("role").eq("id", user.id).maybeSingle();
  if (profile?.role !== "admin") throw new Error("Forbidden");
}

export async function setAgentStatus(agentId: string, status: "approved" | "rejected") {
  await requireAdmin();
  const admin = createAdminClient();
  if (!admin) return;
  await admin.from("agents").update({ status, updated_at: new Date().toISOString() }).eq("id", agentId);
  revalidatePath("/admin");
  revalidatePath("/marketplace");
}

export async function setUserBanned(userId: string, banned: boolean) {
  await requireAdmin();
  const admin = createAdminClient();
  if (!admin) return;
  await admin.from("profiles").update({ banned }).eq("id", userId);
  await admin.auth.admin.updateUserById(userId, { ban_duration: banned ? "87600h" : "none" });
  revalidatePath("/admin");
}

export async function createCategory(formData: FormData) {
  await requireAdmin();
  const admin = createAdminClient();
  if (!admin) return;
  const name = String(formData.get("name") ?? "").trim();
  if (!name) return;
  const id = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
  if (!id) return;
  await admin.from("categories").insert({ id, name });
  revalidatePath("/admin");
}
