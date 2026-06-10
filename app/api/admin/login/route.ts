import { NextRequest, NextResponse } from "next/server";
import { validateAdminPassword } from "@/lib/admin";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const password = String(formData.get("password") || "");

    if (!validateAdminPassword(password)) {
      return NextResponse.redirect(new URL("/admin?error=1", request.url), 303);
    }

    const response = NextResponse.redirect(new URL("/admin", request.url), 303);
    response.cookies.set("admin_token", password, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 8
    });

    return response;
  } catch (error) {
    const message = error instanceof Error ? error.message : "Login failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
