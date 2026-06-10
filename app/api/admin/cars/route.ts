import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin";
import { DEFAULT_CAR_IMAGE_URL } from "@/lib/car-images";
import { numberFromForm, stringFromForm, toJsonList } from "@/lib/format";
import { prisma } from "@/lib/prisma";

export async function POST(request: NextRequest) {
  try {
    if (!isAdminAuthenticated()) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const form = await request.formData();
    const action = stringFromForm(form.get("_action"), "create");

    if (action === "delete") {
      await prisma.carModel.delete({ where: { id: numberFromForm(form.get("id")) } });
      return NextResponse.redirect(new URL("/admin?tab=cars", request.url), 303);
    }

    await prisma.carModel.create({
      data: {
        slug: stringFromForm(form.get("slug")),
        brand: stringFromForm(form.get("brand")),
        series: stringFromForm(form.get("series")),
        modelName: stringFromForm(form.get("modelName")),
        bodyType: stringFromForm(form.get("bodyType"), "敞篷车"),
        roofType: stringFromForm(form.get("roofType"), "软顶"),
        priceMin: numberFromForm(form.get("priceMin")),
        priceMax: numberFromForm(form.get("priceMax")),
        usedPriceMin: numberFromForm(form.get("usedPriceMin")),
        usedPriceMax: numberFromForm(form.get("usedPriceMax")),
        engine: stringFromForm(form.get("engine"), "待补充"),
        seats: numberFromForm(form.get("seats"), 2),
        power: stringFromForm(form.get("power"), "待补充"),
        imageUrl: stringFromForm(form.get("imageUrl"), DEFAULT_CAR_IMAGE_URL),
        intro: stringFromForm(form.get("intro"), "待补充"),
        pros: toJsonList(form.get("pros")),
        cons: toJsonList(form.get("cons")),
        commonIssues: toJsonList(form.get("commonIssues")),
        maintenanceCost: numberFromForm(form.get("maintenanceCost"), 1.5),
        recommendScore: numberFromForm(form.get("recommendScore"), 70),
        suitableFor: toJsonList(form.get("suitableFor")),
        notSuitableFor: toJsonList(form.get("notSuitableFor"))
      }
    });

    return NextResponse.redirect(new URL("/admin?tab=cars", request.url), 303);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Car admin action failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
