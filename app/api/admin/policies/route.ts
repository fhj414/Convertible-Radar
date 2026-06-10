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
      await prisma.policy.delete({ where: { id: numberFromForm(form.get("id")) } });
      return NextResponse.redirect(new URL("/admin?tab=policies", request.url), 303);
    }

    await prisma.policy.create({
      data: {
        city: stringFromForm(form.get("city")),
        title: stringFromForm(form.get("title")),
        content: stringFromForm(form.get("content")),
        source: stringFromForm(form.get("source"), "手动录入")
      }
    });

    return NextResponse.redirect(new URL("/admin?tab=policies", request.url), 303);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Policy admin action failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
