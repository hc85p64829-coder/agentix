import { redirect } from "next/navigation";
import { SiteHeader } from "@/components/site-header";
import { WorkspaceShell } from "@/components/workspace-shell";
import { getMyAgents } from "@/lib/agents";
import { getCurrentProfile, getCurrentUser } from "@/lib/profile";
import { createClient } from "@/lib/supabase/server";

export default async function Workspace() {
  const supabase = await createClient();
  if (supabase) {
    const user = await getCurrentUser();
    if (!user) redirect("/login");
  }

  const [agents, profile] = await Promise.all([getMyAgents(), getCurrentProfile()]);
  const userName = profile?.name || profile?.email?.split("@")[0] || "there";

  return (
    <>
      <SiteHeader />
      <WorkspaceShell agents={agents} userName={userName} />
    </>
  );
}
