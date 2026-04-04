import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;

    // Verify the caller is an admin
    const authHeader = req.headers.get("Authorization");
    if (!authHeader) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), {
        status: 401,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const anonClient = createClient(supabaseUrl, Deno.env.get("SUPABASE_PUBLISHABLE_KEY")!, {
      global: { headers: { Authorization: authHeader } },
    });

    const { data: { user } } = await anonClient.auth.getUser();
    if (!user) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), {
        status: 401,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Check admin role
    const adminClient = createClient(supabaseUrl, serviceRoleKey);
    const { data: roleData } = await adminClient
      .from("user_roles")
      .select("role")
      .eq("user_id", user.id)
      .single();

    if (roleData?.role !== "admin") {
      return new Response(JSON.stringify({ error: "Forbidden" }), {
        status: 403,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // List all users from auth
    const { data: { users }, error } = await adminClient.auth.admin.listUsers({ perPage: 500 });
    if (error) throw error;

    // Get all roles and profiles
    const { data: roles } = await adminClient.from("user_roles").select("user_id, role");
    const { data: profiles } = await adminClient.from("profiles").select("id, full_name, avatar_url, organization, city, country");

    const rolesMap: Record<string, string> = {};
    for (const r of roles ?? []) rolesMap[r.user_id] = r.role;

    const profilesMap: Record<string, { full_name: string; avatar_url: string | null; organization: string; city: string; country: string }> = {};
    for (const p of profiles ?? []) profilesMap[p.id] = { full_name: p.full_name, avatar_url: p.avatar_url, organization: p.organization ?? "", city: p.city ?? "", country: p.country ?? "" };

    const result = users.map((u) => ({
      id: u.id,
      email: u.email,
      created_at: u.created_at,
      role: rolesMap[u.id] ?? "participante",
      full_name: profilesMap[u.id]?.full_name ?? "",
      avatar_url: profilesMap[u.id]?.avatar_url ?? null,
      organization: profilesMap[u.id]?.organization ?? "",
      city: profilesMap[u.id]?.city ?? "",
      country: profilesMap[u.id]?.country ?? "",
    }));

    return new Response(JSON.stringify(result), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
