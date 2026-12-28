import type { APIEvent } from "@solidjs/start/server";
import { validateConformance } from "~/lib/conformance";
import { parseAndVerifyGitHubOidcToken } from "~/lib/auth";
import { recordSubmission } from "~/lib/registry-store";
import { defaultSecurityReviewer } from "~/lib/security-review";

export async function POST(event: APIEvent) {
  const auth = event.request.headers.get("authorization") || "";
  const token = auth.toLowerCase().startsWith("bearer ") ? auth.slice(7).trim() : "";
  if (!token) {
    return Response.json(
      { error: "Missing GitHub Actions OIDC Bearer token." },
      { status: 401 },
    );
  }

  const check = await parseAndVerifyGitHubOidcToken(token);
  if (!check.ok || !check.claims) {
    return Response.json(
      { error: check.error || "Invalid OIDC token." },
      { status: 401 },
    );
  }

  let body: {
    version?: string;
    helpText?: string;
    helpJson?: string;
    uiProtocolSample?: string;
    claimedSpecs?: string[];
  };
  try {
    body = await event.request.json();
  } catch {
    return Response.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const repoUrl = `https://github.com/${check.claims.repository}`;
  const version = (body.version ?? check.claims.ref?.replace(/^refs\/tags\//, "") ?? "").trim();
  if (!version) {
    return Response.json({ error: "version is required." }, { status: 400 });
  }

  const report = validateConformance({
    helpText: body.helpText,
    helpJson: body.helpJson,
    uiProtocolSample: body.uiProtocolSample,
    claimedSpecs: body.claimedSpecs,
  });

  const securityReview = await defaultSecurityReviewer.review({
    repoUrl,
    version,
    helpText: body.helpText,
    helpJson: body.helpJson,
    manifestSample: body.uiProtocolSample,
  });

  const project = await recordSubmission({
    repoUrl,
    version,
    commitSha: check.claims.sha,
    source: "trusted-publisher",
    report,
    securityReview,
  });

  return Response.json({
    ok: true,
    note: "Cryptographically verified via GitHub Actions JWKS.",
    project: project.slug,
    version,
    badgeUrl: `/api/badge/${project.slug}.svg`,
    reportUrl: `/projects/${project.slug}`,
  });
}
