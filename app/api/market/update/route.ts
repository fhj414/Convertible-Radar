import { NextResponse } from "next/server";
import { simulateMarketUpdate } from "@/lib/market-simulator";

export const runtime = "nodejs";

async function update() {
  try {
    const result = await simulateMarketUpdate();
    return NextResponse.json({
      ok: true,
      message: "模拟行情更新完成",
      ...result
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Market update failed";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}

export async function GET() {
  return update();
}

export async function POST() {
  return update();
}
