export async function GET() {
  return Response.json({
    pending: [
      { id: 1, product: "SupportHub", action: "Draft reply to ticket #4821", aiConfidence: "92%" },
    ],
  });
}

export async function POST(req: Request) {
  const { id, decision } = await req.json();
  return Response.json({ status: "placeholder", id, decision });
}
