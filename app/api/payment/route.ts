export async function POST(req: Request) {
  const { plan } = await req.json();

  // Razorpay अभी configure नहीं है — placeholder जवाब
  return Response.json({
    status: "placeholder",
    message: `Razorpay integration ready — plan: ${plan}. Add RAZORPAY_KEY_ID + RAZORPAY_KEY_SECRET in Cloudflare/Env to go live.`,
  });
}
