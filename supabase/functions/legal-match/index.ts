const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, "Content-Type": "application/json" } });

type Opt = { slug: string; title: string; summary?: string };

const schema = {
  type: "object",
  additionalProperties: false,
  required: ["summary", "practiceAreas", "caseStudies"],
  properties: {
    summary: { type: "string" },
    practiceAreas: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        required: ["slug", "reason"],
        properties: { slug: { type: "string" }, reason: { type: "string" } },
      },
    },
    caseStudies: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        required: ["slug", "reason"],
        properties: { slug: { type: "string" }, reason: { type: "string" } },
      },
    },
  },
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: cors });
  try {
    const apiKey = Deno.env.get("LOVABLE_API_KEY");
    if (!apiKey) return json({ error: "AI is not configured." }, 500);
    const { issue, areas, cases } = await req.json() as { issue: string; areas: Opt[]; cases: Opt[] };
    const text = String(issue ?? "").trim().slice(0, 3000);
    if (text.length < 15) return json({ error: "Please describe your issue in a little more detail." }, 400);
    const fmt = (o: Opt[]) => (o ?? []).slice(0, 60).map((x) => `- ${x.slug}: ${x.title}${x.summary ? ` — ${String(x.summary).slice(0, 200)}` : ""}`).join("\n");

    const instructions = `You are an intake assistant for AFRCAR ADVOCATES, a law firm in Dar es Salaam, Tanzania. Read the prospective client's description and recommend the most relevant practice areas (1-3) and case studies (0-3) ONLY from the lists given, using their exact slugs. Write a short neutral summary (max 2 sentences) of the issue and a one-sentence reason for each pick, referencing Tanzanian law where natural. Do not give legal advice or predict outcomes.\n\nPractice areas:\n${fmt(areas)}\n\nCase studies:\n${fmt(cases)}`;

    const res = await fetch("https://ai.gateway.lovable.dev/v1/responses", {
      method: "POST",
      signal: req.signal,
      headers: { "Content-Type": "application/json", "Lovable-API-Key": apiKey, "X-Lovable-AIG-SDK": "fetch" },
      body: JSON.stringify({
        model: "openai/gpt-6-astra",
        instructions,
        input: [{ role: "user", content: text }],
        stream: true,
        store: false,
        reasoning: { effort: "low", summary: "auto" },
        include: ["reasoning.encrypted_content"],
        text: { format: { type: "json_schema", name: "match", strict: true, schema } },
      }),
    });

    if (!res.ok || !res.body) {
      let msg = "The AI service could not process this request.";
      try { const e = await res.json(); msg = e?.error?.message ?? e?.message ?? msg; } catch { /* ignore */ }
      if (res.status === 429) msg = "Too many requests right now — please try again in a minute.";
      if (res.status === 402) msg = "AI credits are exhausted for this site. Please contact the firm directly.";
      return json({ error: msg }, res.status);
    }

    const reader = res.body.getReader();
    const dec = new TextDecoder();
    let buf = "", out = "", done = false, failed = "";
    while (!done) {
      const r = await reader.read();
      if (r.done) break;
      buf += dec.decode(r.value, { stream: true });
      let i;
      while ((i = buf.indexOf("\n")) >= 0) {
        const line = buf.slice(0, i).trim();
        buf = buf.slice(i + 1);
        if (!line.startsWith("data:")) continue;
        const data = line.slice(5).trim();
        if (data === "[DONE]") { done = true; break; }
        try {
          const ev = JSON.parse(data);
          if (ev.type === "response.output_text.delta") out += ev.delta ?? "";
          else if (ev.type === "response.failed" || ev.type === "error") failed = ev?.response?.error?.message ?? ev?.message ?? "AI request failed.";
          else if (ev.type === "response.completed") done = true;
        } catch { /* partial */ }
      }
    }
    if (failed) return json({ error: failed }, 502);
    if (!out) return json({ error: "The AI could not produce a recommendation for this description." }, 502);
    return json(JSON.parse(out));
  } catch (e) {
    if (req.signal.aborted) return new Response(null, { status: 499, headers: cors });
    console.error(e);
    return json({ error: "Something went wrong. Please try again." }, 500);
  }
});
