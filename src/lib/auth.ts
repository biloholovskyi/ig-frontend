import { cookies } from "next/headers";
import { AUTH_COOKIE_NAME } from "@/constants";

// Server-side: read auth token from HttpOnly cookie
export async function getAuthToken(): Promise<string | undefined> {
  const cookieStore = await cookies();
  return cookieStore.get(AUTH_COOKIE_NAME)?.value;
}

// Server-side: check if user is authenticated
export async function isAuthenticated(): Promise<boolean> {
  const token = await getAuthToken();
  return Boolean(token);
}
