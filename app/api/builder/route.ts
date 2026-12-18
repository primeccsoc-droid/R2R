export async function POST(req: Request) {
  const { idea } = await req.json();
  if (!idea) return Response.json({ error: "No idea provided" }, { status: 400 });

  return Response.json({
    blueprint: "R2R Builder endpoint placeholder. Add HF_ENDPOINT + HF_API_KEY to enable live generation.",
    source: "R2R Placeholder",
    confidence: "Unknown",
  });
}
