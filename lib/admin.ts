import { cookies } from "next/headers";

export function isAdminAuthenticated() {
  const password = process.env.ADMIN_PASSWORD;
  if (!password) {
    return false;
  }

  return cookies().get("admin_token")?.value === password;
}

export function validateAdminPassword(password: string) {
  return Boolean(process.env.ADMIN_PASSWORD && password === process.env.ADMIN_PASSWORD);
}
