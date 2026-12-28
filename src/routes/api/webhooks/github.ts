import type { APIEvent } from "@solidjs/start/server";
import { validateConformance } from "~/lib/conformance";
import { verifyGitHubWebhookSignature } from "~/lib/auth";
import { recordSubmission } from "~/lib/registry-store";
import { defaultSecurityReviewer } from "~/lib/security-review";

export async function POST(event: APIEvent) {
  const rawBody = await event.request.text();
  const sig = event.request.headers.get("x-hub-signature-256");
  const verification = verifyGitHubWebhookSignature(rawBody, sig);
  if (!verification.valid) {
    return Response.json({ error: "Invalid webhook signature." }, { status: 401 });
  }

  const eventName = event.request.headers.get("x-github-event") || "";
  if (eventName === "ping") {
    return Response.json({ ok: true, event: "ping" });
  }

  let payload: {
    action?: string;
    repository?: { html_url?: string; name?: string; description?: string };
    release?: { tag_name?: string; body?: string; target_commitish?: string };
  };
  try {
    payload = JSON.parse(rawBody);
  } catch {
    return Response.json({ error: "Invalid webhook JSON." }, { status: 400 });
  }

  if (eventName !== "release" || payload.action !== "published") {
    return Response.json({
      ignored: true,
      reason: `Event '${eventName}:${payload.action ?? ""}' is not release:published.`,
    });
  }

  const repoUrl = payload.repository?.html_url?.trim() || "";
  const version = payload.release?.tag_name?.trim() || "";
  if (!repoUrl || !version) {
    return Response.json({ error: "Missing repository or release tag_name." }, { status: 400 });
  }

  const helpText = payload.release?.body || "";
  const report = validateConformance({ helpText });
  const securityReview = await defaultSecurityReviewer.review({
    repoUrl,
    version,
    helpText,
  });

  const project = await recordSubmission({
    repoUrl,
    displayName: payload.repository?.name,
    description: payload.repository?.description,
    version,
    commitSha: payload.release?.target_commitish,
    source: "webhook",
    report,
    securityReview,
  });

  return Response.json({
    ok: true,
    webhookSignatureVerified: verification.configured,
    project: project.slug,
    version,
    reportUrl: `/projects/${project.slug}`,
  });
}
