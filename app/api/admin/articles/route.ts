import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin";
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
      await prisma.article.delete({ where: { id: numberFromForm(form.get("id")) } });
      return NextResponse.redirect(new URL("/admin?tab=articles", request.url), 303);
    }

    await prisma.article.create({
      data: {
        title: stringFromForm(form.get("title")),
        slug: stringFromForm(form.get("slug")),
        category: stringFromForm(form.get("category"), "避坑"),
        summary: stringFromForm(form.get("summary")),
        content: stringFromForm(form.get("content")),
        tags: toJsonList(form.get("tags"))
      }
    });

    return NextResponse.redirect(new URL("/admin?tab=articles", request.url), 303);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Article admin action failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
