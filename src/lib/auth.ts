import { cookies } from "next/headers";
import { ADMIN_COOKIE_NAME, verifySessionToken } from "./auth-tokens";

export {
  ADMIN_COOKIE_NAME,
  createSessionToken,
  verifyAdminPassword,
  verifySessionToken,
} from "./auth-tokens";

export async function isAdminAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}
