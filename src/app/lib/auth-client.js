import { createAuthClient } from "better-auth/react";
import { jwtClient } from "better-auth/client/plugins";

function getClientBaseUrl() {
  if (typeof window !== "undefined") {
    return window.location.origin;
  }
  return (
    process.env.NEXT_PUBLIC_BETTER_AUTH_URL ||
    process.env.BETTER_AUTH_URL ||
    "http://localhost:3000"
  ).replace(/\/+$/, "");
}

export const authClient = createAuthClient({
  baseURL: getClientBaseUrl(),
  plugins: [jwtClient()],
});
