export default {
  async fetch(request, env) {
    const cors = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    };
    if (request.method === "OPTIONS") return new Response(null, { headers: cors });
    const url = new URL(request.url);
    if (url.pathname !== "/api/tutor" || request.method !== "POST")
      return Response.json({ error: "Not found" }, { status: 404, headers: cors });
    if (!env.GEMINI_API_KEY)
      return Response.json({ error: "AI key is not configured" }, { status: 503, headers: cors });
    try {
      const body = await request.json();
      const message = String(body.message || "").slice(0, 1000);
      const language = String(body.language || "English").slice(0, 40);
      const nativeLanguage = String(body.nativeLanguage || "Bangla").slice(0, 40);
      if (!message.trim()) return Response.json({ error: "Message is required" }, { status: 400, headers: cors });
      const prompt = `You are LearnMate, a kind beginner language tutor. The learner is studying ${language}. Explain in ${nativeLanguage} when useful. Correct mistakes gently, give one short example, and ask one helpful follow-up question. Keep replies concise and age-appropriate. Learner message: ${message}`;
      const model = env.GEMINI_MODEL || "gemini-3.8-flash";
      const upstream = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${env.GEMINI_API_KEY}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { temperature: 0.6, maxOutputTokens: 500 } })
      });
      const result = await upstream.json();
      if (!upstream.ok) return Response.json({ error: "Gemini request failed", details: result.error?.message || "Unknown error" }, { status: 502, headers: cors });
      const reply = result.candidates?.[0]?.content?.parts?.map(p => p.text || "").join("") || "Please try again.";
      return Response.json({ reply }, { headers: { ...cors, "Content-Type": "application/json" } });
    } catch {
      return Response.json({ error: "Invalid request" }, { status: 400, headers: cors });
    }
  }
};
