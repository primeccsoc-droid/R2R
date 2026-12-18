export async function POST(req: Request) {
  const { question } = await req.json();
  if (!question) return Response.json({ error: "No question" }, { status: 400 });

  // Founder / Revenue / Funding ब्लॉक (Truth नियम)
  if (/\b(founder|co-founder|founded|revenue|funding|valuation|users|arr|mrr|profit)\b/i.test(question)) {
    return Response.json({
      answer: "Founder/Revenue/Funding Data Not Shown — R2R shows only Business Model + SaaS Core.",
      source: "R2R Policy",
      confidence: "High",
    });
  }

  // HF Endpoint बाद में जुड़ेगा (अभी placeholder)
  return Response.json({
    answer: "R2R Model Endpoint abhi configure nahi hai. (Baad mein HF_ENDPOINT + HF_API_KEY add karenge.)",
    source: "R2R Placeholder",
    confidence: "Unknown",
  });
}
