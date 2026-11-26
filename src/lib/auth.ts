import { cookies } from "next/headers";

export const ADMIN_COOKIE_NAME = "rf_admin_session";

export function getAdminPasscode(): string {
  return process.env.ADMIN_PASSCODE || "1234";
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  return token === getAdminPasscode();
}
