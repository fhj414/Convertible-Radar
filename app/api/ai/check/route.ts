import { NextRequest, NextResponse } from "next/server";
import { buildCheckMessages, parseStructuredJson, type CheckInput } from "@/lib/ai-prompts";
import { askOpenRouter } from "@/lib/openrouter";
import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";

function getStatus(error: Error) {
  return error.message.includes("OPENROUTER_API_KEY") ? 503 : 500;
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as Partial<CheckInput>;
    const input: CheckInput = {
      description: String(body.description || "")
    };

    if (input.description.length < 20) {
      return NextResponse.json({ error: "请粘贴更完整的车源描述。" }, { status: 400 });
    }

    const raw = await askOpenRouter(buildCheckMessages(input));
    const report = parseStructuredJson(raw) || { raw };

    await prisma.aiReport.create({
      data: {
        type: "listing-check",
        input: JSON.stringify(input),
        output: JSON.stringify(report)
      }
    });

    return NextResponse.json({ report, raw });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Listing check failed";
    return NextResponse.json({ error: message }, { status: getStatus(new Error(message)) });
  }
}
