import createMiddleware from "next-intl/middleware";
import type { NextRequest } from "next/server";
import { routing } from "./routing";

const handleLocale = createMiddleware(routing);
const dev = process.env.NODE_ENV !== "production";

export default function proxy(request: NextRequest) {
  const nonce = btoa(crypto.randomUUID());
  const csp = [
    "default-src 'self'",
    // only scripts carrying this request's nonce (and what they load) may run
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${dev ? " 'unsafe-eval'" : ""}`,
    "style-src 'self' 'unsafe-inline'", // Emotion injects style tags
    "img-src 'self' data: blob: https://storage.googleapis.com",
    "font-src 'self' data:",
    `connect-src 'self' https://api.crmmu.ccenter.uz${dev ? " ws:" : ""}`,
    "frame-src 'self' blob:",
    "object-src 'self' blob:",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'self'",
  ].join("; ");

  // Next reads the nonce from the request's CSP header and puts it on its scripts
  request.headers.set("Content-Security-Policy", csp);
  const response = handleLocale(request);
  response.headers.set("Content-Security-Policy", csp);

  return response;
}

export const config = {
  // the second entry keeps the CSP on pages whose path has a dot
  matcher: ["/((?!_next|.*\\..*).*)", "/(ru|uz)/:path*"],
};
