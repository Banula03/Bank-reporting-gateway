import { NextRequest } from "next/server";

export interface PolicyResult {
  allowed: boolean;
  clientIp: string;
  reason?: string;
}

/**
 * Extracts the real client IP from the request.
 *
 * Priority order:
 *  1. x-forwarded-for  — set by proxies / load balancers (first IP is the original client)
 *  2. x-real-ip        — set by Nginx reverse proxies
 *  3. req.ip           — Next.js built-in (works without a proxy)
 */
function extractClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }

  const realIp = req.headers.get("x-real-ip");
  if (realIp) return realIp.trim();

  return "unknown";
}

/**
 * CORE IP POLICY
 *
 * Checks whether the incoming request originates from an allowed IP address.
 * This ensures only the AS-400 server can call the /api/auth endpoint.
 *
 * Configuration (.env):
 *   ALLOWED_IPS=192.168.1.50,10.0.0.5
 *
 *   - Comma-separated list of allowed IPs.
 *   - If ALLOWED_IPS is NOT set → policy is OPEN (dev/test mode — logs a warning).
 *   - If ALLOWED_IPS is set     → any IP not in the list is blocked with 403.
 */
export function checkIpPolicy(req: NextRequest): PolicyResult {
  const clientIp = extractClientIp(req);

  const allowedIpsEnv = process.env.ALLOWED_IPS?.trim() || "";

  // Dev mode: no ALLOWED_IPS configured → allow all, but warn
  if (!allowedIpsEnv) {
    console.warn(
      "[Policy] ⚠️  ALLOWED_IPS is not set — IP policy is OPEN (dev mode). " +
      `Request from: ${clientIp}`
    );
    return { allowed: true, clientIp };
  }

  // Production mode: check against whitelist
  const allowedList = allowedIpsEnv.split(",").map((ip) => ip.trim());

  if (allowedList.includes(clientIp)) {
    console.log(`[Policy] ✅ IP allowed: ${clientIp}`);
    return { allowed: true, clientIp };
  }

  console.warn(`[Policy] 🚫 IP BLOCKED: "${clientIp}" is not in ALLOWED_IPS.`);
  return {
    allowed: false,
    clientIp,
    reason: `Access denied. Your IP (${clientIp}) is not authorized to call this API.`,
  };
}
