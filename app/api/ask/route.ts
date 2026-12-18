export async function POST(req: Request) {
  const { question, mode } = await req.json();
  if (!question) return Response.json({ error: "No question" }, { status: 400 });

  // Founder/Revenue Block
  if (/\b(founder|co-founder|founded|revenue|funding|valuation|users|arr|mrr|profit)\b/i.test(question)) {
    return Response.json({
      answer: "Founder/Revenue/Funding Data Not Shown — R2R shows only Business Model + SaaS Core.",
      source: "R2R Policy",
      confidence: "High",
    });
  }

  // Placeholder (HF Endpoint बाद में)
  const modeLabel = mode === "builder" ? "Builder" : mode === "stack" ? "Core Stack" : "Ask Truth";
  return Response.json({
    answer: `[${modeLabel}] R2R Model Endpoint is not yet configured. Add HF_ENDPOINT + HF_API_KEY to enable live responses.`,
    source: "R2R Placeholder",
    confidence: "Unknown",
  });
}
