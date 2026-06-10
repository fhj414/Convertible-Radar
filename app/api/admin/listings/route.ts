import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin";
import { numberFromForm, stringFromForm } from "@/lib/format";
import { prisma } from "@/lib/prisma";

export async function POST(request: NextRequest) {
  try {
    if (!isAdminAuthenticated()) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const form = await request.formData();
    const action = stringFromForm(form.get("_action"), "create");

    if (action === "delete") {
      await prisma.carListing.delete({ where: { id: numberFromForm(form.get("id")) } });
      return NextResponse.redirect(new URL("/admin?tab=listings", request.url), 303);
    }

    await prisma.carListing.create({
      data: {
        title: stringFromForm(form.get("title")),
        brand: stringFromForm(form.get("brand")),
        series: stringFromForm(form.get("series")),
        year: numberFromForm(form.get("year"), new Date().getFullYear()),
        mileage: numberFromForm(form.get("mileage")),
        price: numberFromForm(form.get("price")),
        city: stringFromForm(form.get("city")),
        source: stringFromForm(form.get("source"), "手动录入"),
        sourceUrl: stringFromForm(form.get("sourceUrl")) || null,
        emissionStandard: stringFromForm(form.get("emissionStandard"), "待确认"),
        ownerCount: numberFromForm(form.get("ownerCount"), 1),
        accidentText: stringFromForm(form.get("accidentText"), "待确认"),
        description: stringFromForm(form.get("description"), "待补充"),
        riskScore: numberFromForm(form.get("riskScore"), 30),
        aiSummary: stringFromForm(form.get("aiSummary"), "手动录入车源，建议补充 AI 分析。"),
        fetchedAt: new Date()
      }
    });

    return NextResponse.redirect(new URL("/admin?tab=listings", request.url), 303);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Listing admin action failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
