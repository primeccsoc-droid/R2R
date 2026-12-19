import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { question, mode = "truth", clientId, service, userId } = await req.json();

    if (!question || !userId || !clientId) {
      return NextResponse.json({ error: "question, clientId, userId required" }, { status: 400 });
    }

    const validModes = ["truth", "builder", "core"];
    if (!validModes.includes(mode)) {
      return NextResponse.json({ error: "Invalid mode" }, { status: 400 });
    }

    if (/\b(founder|co-founder|founded|revenue|funding|valuation|users|arr|mrr|profit)\b/i.test(question)) {
      return NextResponse.json({
        answer: "Founder/Revenue/Funding Data Not Shown — R2R shows only Business Model + SaaS Core.",
        source: "R2R Policy",
        confidence: "High",
      });
    }

    const db = process.env.DB as any;
    const { results } = await db
      .prepare(
        `SELECT business_model, frontend, backend, database, infra, payment, workflow, source
         FROM saas_data
         WHERE name = ? AND user_id = ?
         LIMIT 1`
      )
      .bind(clientId, userId)
      .all();

    if (!results || results.length === 0) {
      return NextResponse.json({
        answer: "Unknown - Not in Source - No Guess",
        source: "R2R D1",
        confidence: "Unknown",
      });
    }

    const client = results[0];

    const baseContext = `
Business Model: ${client.business_model}
Frontend: ${client.frontend || "Unknown"}
Backend: ${client.backend || "Unknown"}
Database: ${client.database || "Unknown"}
Infra: ${client.infra || "Unknown"}
Payment: ${client.payment || "Unknown"}
Workflow: ${client.workflow || "Unknown"}
Service: ${service || "Unknown"}
Source: ${client.source}
`;

    let systemPrompt = "";
    if (mode === "truth") {
      systemPrompt = "You are R2R Truth-Only Assistant. Answer only from the client data. No founder/revenue/funding data.";
    } else if (mode === "builder") {
      systemPrompt = "You are R2R Builder. Generate architecture and blueprint using the client data.";
    } else if (mode === "core") {
      systemPrompt = "You are R2R Core Stack Expert. Answer stack/architecture questions using the client data.";
    }

    const prompt = `${systemPrompt}\n\nClient Data:\n${baseContext}\n\nQuestion: ${question}\nAnswer:`;

    const hfRes = await fetch(process.env.HF_ENDPOINT!, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.HF_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        inputs: prompt,
        parameters: { max_new_tokens: 300, temperature: 0.4 },
      }),
    });

    const hfData = await hfRes.json();
    const answer = hfData?.[0]?.generated_text || "Unknown - Not in Source - No Guess";

    await db
      .prepare(
        `INSERT INTO audit_logs (actor, action, entity, metadata)
         VALUES (?, ?, ?, ?)`
      )
      .bind(userId, "ask", clientId, JSON.stringify({ mode, service, question }))
      .run();

    if (mode === "builder" || mode === "core") {
      await db
        .prepare(
          `INSERT INTO approvals (product, action, ai_confidence, status)
           VALUES (?, ?, ?, 'Pending')`
        )
        .bind(`Ask/${mode}`, `${clientId}: ${question}`, "auto")
        .run();
    }

    return NextResponse.json({
      answer,
      source: client.source,
      confidence: "High",
      clientId,
      mode,
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || "Internal error" }, { status: 500 });
  }
}
