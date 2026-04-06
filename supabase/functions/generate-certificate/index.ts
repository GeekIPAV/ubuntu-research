import { createClient } from "https://esm.sh/@supabase/supabase-js@2.49.4";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const authHeader = req.headers.get("Authorization");
    if (!authHeader) {
      return new Response(JSON.stringify({ error: "Missing authorization" }), { status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" } });
    }

    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabaseAnon = Deno.env.get("SUPABASE_ANON_KEY")!;

    // Get user from token
    const userClient = createClient(supabaseUrl, supabaseAnon, {
      global: { headers: { Authorization: authHeader } },
    });
    const { data: { user }, error: userErr } = await userClient.auth.getUser();
    if (userErr || !user) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), { status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" } });
    }

    const { course_id } = await req.json();
    if (!course_id) {
      return new Response(JSON.stringify({ error: "course_id required" }), { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } });
    }

    const admin = createClient(supabaseUrl, supabaseServiceKey);

    // Check enrollment
    const { data: enrollment } = await admin
      .from("course_enrollments")
      .select("id")
      .eq("user_id", user.id)
      .eq("course_id", course_id)
      .maybeSingle();

    if (!enrollment) {
      return new Response(JSON.stringify({ error: "Not enrolled" }), { status: 403, headers: { ...corsHeaders, "Content-Type": "application/json" } });
    }

    // Check completion
    const { data: modules } = await admin.from("course_modules").select("id").eq("course_id", course_id);
    const moduleIds = (modules ?? []).map((m: any) => m.id);
    const { data: lessons } = await admin.from("module_lessons").select("id").in("module_id", moduleIds);
    const lessonIds = (lessons ?? []).map((l: any) => l.id);
    const { data: progress } = await admin.from("user_lesson_progress").select("lesson_id").eq("user_id", user.id).in("lesson_id", lessonIds);
    const completedIds = new Set((progress ?? []).map((p: any) => p.lesson_id));

    if (lessonIds.length === 0 || completedIds.size < lessonIds.length) {
      return new Response(JSON.stringify({ error: "Course not completed" }), { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } });
    }

    // Check existing certificate
    const { data: existing } = await admin
      .from("certificates")
      .select("id, pdf_url")
      .eq("user_id", user.id)
      .eq("course_id", course_id)
      .maybeSingle();

    if (existing) {
      return new Response(JSON.stringify({ certificate: existing }), { headers: { ...corsHeaders, "Content-Type": "application/json" } });
    }

    // Get course and profile data
    const { data: course } = await admin.from("courses").select("title_pt, title_en").eq("id", course_id).single();
    const { data: profile } = await admin.from("profiles").select("full_name").eq("id", user.id).single();

    const name = profile?.full_name || user.email || "Participante";
    const courseTitle = course?.title_pt || "Curso";
    const date = new Date().toLocaleDateString("pt-PT", { year: "numeric", month: "long", day: "numeric" });

    // Generate simple SVG-based certificate (no external deps)
    const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600">
  <rect width="800" height="600" fill="#fafaf8" stroke="#2c5aa0" stroke-width="8"/>
  <rect x="20" y="20" width="760" height="560" fill="none" stroke="#2c5aa0" stroke-width="2"/>
  <text x="400" y="80" text-anchor="middle" font-family="serif" font-size="32" fill="#2c5aa0" font-weight="bold">CERTIFICADO</text>
  <text x="400" y="120" text-anchor="middle" font-family="serif" font-size="16" fill="#666">de Conclusão</text>
  <line x1="200" y1="140" x2="600" y2="140" stroke="#2c5aa0" stroke-width="1"/>
  <text x="400" y="200" text-anchor="middle" font-family="sans-serif" font-size="14" fill="#666">Certifica-se que</text>
  <text x="400" y="250" text-anchor="middle" font-family="serif" font-size="28" fill="#1a1a1a" font-weight="bold">${escapeXml(name)}</text>
  <text x="400" y="310" text-anchor="middle" font-family="sans-serif" font-size="14" fill="#666">concluiu com sucesso o curso</text>
  <text x="400" y="360" text-anchor="middle" font-family="serif" font-size="22" fill="#2c5aa0" font-weight="bold">${escapeXml(courseTitle)}</text>
  <text x="400" y="440" text-anchor="middle" font-family="sans-serif" font-size="13" fill="#666">${date}</text>
  <text x="400" y="530" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#999">Ubuntu Research Academy</text>
</svg>`;

    // Upload SVG to storage as certificate
    const fileName = `certificates/${user.id}/${course_id}.svg`;
    const { error: uploadErr } = await admin.storage
      .from("course-resources")
      .upload(fileName, new Blob([svg], { type: "image/svg+xml" }), { upsert: true });

    const { data: urlData } = admin.storage.from("course-resources").getPublicUrl(fileName);
    const pdfUrl = urlData?.publicUrl || "";

    // Save certificate record
    const { data: cert, error: insertErr } = await admin
      .from("certificates")
      .insert({ user_id: user.id, course_id, pdf_url: pdfUrl })
      .select()
      .single();

    if (insertErr) {
      return new Response(JSON.stringify({ error: insertErr.message }), { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } });
    }

    return new Response(JSON.stringify({ certificate: cert }), { headers: { ...corsHeaders, "Content-Type": "application/json" } });
  } catch (err) {
    return new Response(JSON.stringify({ error: (err as Error).message }), { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } });
  }
});

function escapeXml(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}
