
import { predictFraud, predictBatch } from "@/lib/fraudModel";

export async function POST(req) {
  try {
    const body = await req.json();

    // CSV case
    if (Array.isArray(body)) {
      const results = predictBatch(body);
      return Response.json({ results });
    }

    // Single prediction
    const result = predictFraud(body);
    return Response.json({ result });

  } catch (err) {
    console.error(err);
    return Response.json({ error: "Server error" }, { status: 500 });
  }
}