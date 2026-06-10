import { NextRequest, NextResponse } from "next/server";
import { buildAdvisorMessages, parseStructuredJson, type AdvisorInput } from "@/lib/ai-prompts";
import { askOpenRouter } from "@/lib/openrouter";
import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";

function getStatus(error: Error) {
  return error.message.includes("OPENROUTER_API_KEY") ? 503 : 500;
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as Partial<AdvisorInput>;
    const input: AdvisorInput = {
      budget: String(body.budget || ""),
      city: String(body.city || ""),
      targetModel: String(body.targetModel || ""),
      year: String(body.year || ""),
      mileage: String(body.mileage || ""),
      ownerCount: String(body.ownerCount || ""),
      price: String(body.price || ""),
      conditionText: String(body.conditionText || "")
    };

    if (!input.targetModel || !input.price || !input.conditionText) {
      return NextResponse.json(
        { error: "请至少填写目标车型、报价和车况描述。" },
        { status: 400 }
      );
    }

    const raw = await askOpenRouter(buildAdvisorMessages(input));
    const report = parseStructuredJson(raw) || { raw };

    await prisma.aiReport.create({
      data: {
        type: "advisor",
        input: JSON.stringify(input),
        output: JSON.stringify(report)
      }
    });

    return NextResponse.json({ report, raw });
  } catch (error) {
    const message = error instanceof Error ? error.message : "AI advisor failed";
    return NextResponse.json({ error: message }, { status: getStatus(new Error(message)) });
  }
}
