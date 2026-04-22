/**
 * Cloudflare Pages Function: POST /api/fix
 *
 * Environment variable required:
 *   ANTHROPIC_API_KEY  — set in Cloudflare Pages project settings
 *
 * Request body (JSON):
 *   { text: string, systemPrompt: string }
 *
 * Response (JSON):
 *   { corrected: string, enhanced: string, tip: string }
 */

export async function onRequestPost(context) {
  const { request, env } = context;

  // --- CORS headers (tighten in production) ---
  const corsHeaders = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
  };

  try {
    // Parse request body
    let body;
    try {
      body = await request.json();
    } catch {
      return new Response(
        JSON.stringify({ error: "Invalid JSON in request body." }),
        { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    const { text, systemPrompt } = body;

    if (!text || typeof text !== "string" || !text.trim()) {
      return new Response(
        JSON.stringify({ error: "Request must include a non-empty 'text' field." }),
        { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    if (!systemPrompt || typeof systemPrompt !== "string") {
      return new Response(
        JSON.stringify({ error: "Request must include a 'systemPrompt' field." }),
        { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    const apiKey = env.ANTHROPIC_API_KEY;
    if (!apiKey) {
      console.error("ANTHROPIC_API_KEY environment variable is not set.");
      return new Response(
        JSON.stringify({ error: "Server configuration error. Please contact support." }),
        { status: 500, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    // --- Call Anthropic Messages API ---
    const anthropicRes = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-haiku-4-5-20251001",
        max_tokens: 1024,
        system: systemPrompt,
        messages: [{ role: "user", content: text.trim() }],
      }),
    });

    if (!anthropicRes.ok) {
      const errText = await anthropicRes.text();
      console.error("Anthropic API error:", anthropicRes.status, errText);
      return new Response(
        JSON.stringify({ error: `AI service error (${anthropicRes.status}). Please try again.` }),
        { status: 502, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    const anthropicData = await anthropicRes.json();

    // Extract text content from response
    const raw = (anthropicData.content || [])
      .map((block) => (block.type === "text" ? block.text : ""))
      .join("")
      .trim();

    // Parse JSON from model response
    let parsed;
    try {
      // Strip any accidental markdown fences
      const cleaned = raw.replace(/^```json\s*/i, "").replace(/```\s*$/, "").trim();
      parsed = JSON.parse(cleaned);
    } catch {
      console.error("Failed to parse model JSON:", raw);
      return new Response(
        JSON.stringify({ error: "The AI returned an unexpected format. Please try again." }),
        { status: 502, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    // Validate expected fields
    const corrected = typeof parsed.corrected === "string" ? parsed.corrected : "";
    const enhanced = typeof parsed.enhanced === "string" ? parsed.enhanced : "";
    const tip = typeof parsed.tip === "string" ? parsed.tip : "";

    if (!corrected && !enhanced) {
      return new Response(
        JSON.stringify({ error: "The AI returned an empty response. Please try again." }),
        { status: 502, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    return new Response(
      JSON.stringify({ corrected, enhanced, tip }),
      {
        status: 200,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  } catch (err) {
    console.error("Unexpected error in /api/fix:", err);
    return new Response(
      JSON.stringify({ error: "An unexpected error occurred. Please try again." }),
      { status: 500, headers: { "Content-Type": "application/json", ...corsHeaders } }
    );
  }
}

// Handle preflight OPTIONS request
export async function onRequestOptions() {
  return new Response(null, {
    status: 204,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    },
  });
}
