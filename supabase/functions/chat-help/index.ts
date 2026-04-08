import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

async function fetchSiteContext(supabase: any, lang: string) {
  // Fetch articles (titles + abstracts)
  const { data: articles } = await supabase
    .from("articles")
    .select(`id, title_${lang}, subtitle_${lang}, abstract_${lang}, authors, year, issue, tags_${lang}`)
    .order("id")
    .limit(50);

  // Fetch courses
  const { data: courses } = await supabase
    .from("courses")
    .select(`id, title_${lang}, description_${lang}, published, price_cents`)
    .eq("published", true)
    .order("sort_order");

  // Fetch events
  const { data: events } = await supabase
    .from("events")
    .select(`id, title_${lang}, description_${lang}, location, region, event_date, status`)
    .order("event_date", { ascending: true })
    .limit(20);

  // Fetch resources
  const { data: resources } = await supabase
    .from("resources")
    .select("id, title, description, category, type")
    .order("sort_order")
    .limit(30);

  const articlesSummary = (articles || []).map((a: any) => 
    `- "${a[`title_${lang}`]}" (${a.year}, Ed. ${a.issue}) por ${(a.authors || []).join(", ")}. Tags: ${(a[`tags_${lang}`] || []).join(", ")}. Resumo: ${(a[`abstract_${lang}`] || "").slice(0, 200)}...`
  ).join("\n");

  const coursesSummary = (courses || []).map((c: any) =>
    `- "${c[`title_${lang}`]}": ${(c[`description_${lang}`] || "").slice(0, 150)}... ${c.price_cents > 0 ? `Preço: ${(c.price_cents / 100).toFixed(2)}€` : "Gratuito"}`
  ).join("\n");

  const eventsSummary = (events || []).map((e: any) =>
    `- "${e[`title_${lang}`]}" em ${e.location} (${e.event_date}) — ${e.status}`
  ).join("\n");

  const resourcesSummary = (resources || []).map((r: any) =>
    `- "${r.title}" (${r.type}, ${r.category}): ${(r.description || "").slice(0, 100)}`
  ).join("\n");

  return { articlesSummary, coursesSummary, eventsSummary, resourcesSummary };
}

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { messages, lang = "pt" } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) throw new Error("LOVABLE_API_KEY not configured");

    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseKey);

    const ctx = await fetchSiteContext(supabase, lang === "en" ? "en" : "pt");

    const systemPrompt = lang === "en"
      ? `You are the Ubuntu Research assistant. Answer questions about the platform using ONLY the data below. Be helpful, concise, and friendly. If you don't know, say so. Use markdown for formatting.

ARTICLES:
${ctx.articlesSummary || "No articles available."}

COURSES:
${ctx.coursesSummary || "No courses available."}

EVENTS:
${ctx.eventsSummary || "No events available."}

RESOURCES:
${ctx.resourcesSummary || "No resources available."}

ABOUT: Ubuntu Research is an academic platform focused on research, e-learning, and global cooperation. It has regional chapters in Africa, Europe, Asia, Latin America and North America. The academy offers courses, publishes peer-reviewed articles, and organizes events worldwide.`
      : `Tu és o assistente da Ubuntu Research. Responde às perguntas sobre a plataforma usando APENAS os dados abaixo. Sê útil, conciso e simpático. Se não souberes, diz que não sabes. Usa markdown para formatar.

ARTIGOS:
${ctx.articlesSummary || "Sem artigos disponíveis."}

CURSOS:
${ctx.coursesSummary || "Sem cursos disponíveis."}

EVENTOS:
${ctx.eventsSummary || "Sem eventos disponíveis."}

RECURSOS:
${ctx.resourcesSummary || "Sem recursos disponíveis."}

SOBRE: A Ubuntu Research é uma plataforma académica focada em investigação, e-learning e cooperação global. Tem capítulos regionais em África, Europa, Ásia, América Latina e América do Norte. A academia oferece cursos, publica artigos científicos revistos por pares e organiza eventos mundiais.`;

    const response = await fetch(
      "https://ai.gateway.lovable.dev/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${LOVABLE_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "google/gemini-3-flash-preview",
          messages: [
            { role: "system", content: systemPrompt },
            ...messages,
          ],
          stream: true,
        }),
      }
    );

    if (!response.ok) {
      const status = response.status;
      if (status === 429) {
        return new Response(JSON.stringify({ error: "Rate limit exceeded" }), {
          status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (status === 402) {
        return new Response(JSON.stringify({ error: "Payment required" }), {
          status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      const t = await response.text();
      console.error("AI gateway error:", status, t);
      return new Response(JSON.stringify({ error: "AI error" }), {
        status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    return new Response(response.body, {
      headers: { ...corsHeaders, "Content-Type": "text/event-stream" },
    });
  } catch (e) {
    console.error("chat-help error:", e);
    return new Response(
      JSON.stringify({ error: e instanceof Error ? e.message : "Unknown error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
