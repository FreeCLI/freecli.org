import { createHmac, timingSafeEqual } from "node:crypto";
import { createRemoteJWKSet, jwtVerify } from "jose";

export interface DevCentrSession {
  userId: string;
  handle: string;
  issuer: string;
}

export interface GitHubOidcClaims {
  iss: string;
  sub: string;
  repository: string;
  workflow_ref?: string;
  ref?: string;
  sha?: string;
  exp?: number;
}

const GITHUB_ISSUER = "https://token.actions.githubusercontent.com";
const GITHUB_AUDIENCE = "freecli.org";
const GITHUB_JWKS = createRemoteJWKSet(
  new URL("https://token.actions.githubusercontent.com/.well-known/jwks"),
);

export function getDevCentrAuthConfig() {
  const issuer = process.env.DEVCENTR_AUTH_ISSUER?.trim() || "";
  const clientId = process.env.DEVCENTR_AUTH_CLIENT_ID?.trim() || "";
  const clientSecret = process.env.DEVCENTR_AUTH_CLIENT_SECRET?.trim() || "";
  const redirectUri = process.env.DEVCENTR_AUTH_REDIRECT_URI?.trim() || "";
  return {
    configured: Boolean(issuer && clientId && redirectUri),
    issuer,
    clientId,
    clientSecret,
    redirectUri,
  };
}

export async function getDevCentrSession(request: Request): Promise<DevCentrSession | null> {
  const cfg = getDevCentrAuthConfig();
  if (!cfg.configured) return null;

  const auth = request.headers.get("authorization") || "";
  if (!auth.toLowerCase().startsWith("bearer ")) return null;
  const token = auth.slice(7).trim();
  if (!token) return null;

  try {
    const res = await fetch(`${cfg.issuer.replace(/\/+$/, "")}/userinfo`, {
      headers: { authorization: `Bearer ${token}` },
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { sub?: string; preferred_username?: string };
    if (!data.sub) return null;
    return {
      userId: data.sub,
      handle: data.preferred_username || data.sub,
      issuer: cfg.issuer,
    };
  } catch {
    return null;
  }
}

export function verifyGitHubWebhookSignature(
  rawBody: string,
  signatureHeader: string | null,
): { valid: boolean; configured: boolean } {
  const secret = process.env.GITHUB_WEBHOOK_SECRET?.trim();
  if (!secret) {
    return { valid: true, configured: false };
  }
  if (!signatureHeader || !signatureHeader.startsWith("sha256=")) {
    return { valid: false, configured: true };
  }
  const expected =
    "sha256=" + createHmac("sha256", secret).update(rawBody, "utf8").digest("hex");
  const a = Buffer.from(expected, "utf8");
  const b = Buffer.from(signatureHeader, "utf8");
  if (a.length !== b.length) return { valid: false, configured: true };
  return { valid: timingSafeEqual(a, b), configured: true };
}

/**
 * Cryptographically verifies a GitHub Actions OIDC JWT against GitHub's remote JWKS.
 * Rejects forged, unsigned, expired, wrong-issuer, or wrong-audience tokens.
 */
export async function parseAndVerifyGitHubOidcToken(
  token: string,
): Promise<{ ok: boolean; claims?: GitHubOidcClaims; error?: string }> {
  try {
    const { payload } = await jwtVerify(token, GITHUB_JWKS, {
      issuer: GITHUB_ISSUER,
      audience: GITHUB_AUDIENCE,
    });
    const repository = typeof payload.repository === "string" ? payload.repository : "";
    if (!repository) {
      return { ok: false, error: "Missing repository claim." };
    }
    return {
      ok: true,
      claims: {
        iss: String(payload.iss ?? ""),
        sub: String(payload.sub ?? ""),
        repository,
        workflow_ref:
          typeof payload.workflow_ref === "string" ? payload.workflow_ref : undefined,
        ref: typeof payload.ref === "string" ? payload.ref : undefined,
        sha: typeof payload.sha === "string" ? payload.sha : undefined,
        exp: typeof payload.exp === "number" ? payload.exp : undefined,
      },
    };
  } catch (err) {
    return {
      ok: false,
      error: `OIDC verification failed: ${err instanceof Error ? err.message : "invalid token"}`,
    };
  }
}
