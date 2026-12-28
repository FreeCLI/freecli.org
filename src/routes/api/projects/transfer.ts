import type { APIEvent } from "@solidjs/start/server";
import { getDevCentrAuthConfig, getDevCentrSession } from "~/lib/auth";
import { transferProjectPath } from "~/lib/registry-store";

export async function POST(event: APIEvent) {
  const cfg = getDevCentrAuthConfig();
  if (!cfg.configured) {
    return Response.json(
      {
        error:
          "DevCentr Account OIDC is not configured on this instance. Set DEVCENTR_AUTH_ISSUER, DEVCENTR_AUTH_CLIENT_ID, and DEVCENTR_AUTH_REDIRECT_URI.",
      },
      { status: 501 },
    );
  }

  const session = await getDevCentrSession(event.request);
  if (!session) {
    return Response.json(
      { error: "Sign in with a DevCentr Account to change a project's repository path." },
      { status: 401 },
    );
  }

  let body: { currentSlug?: string; newRepoUrl?: string };
  try {
    body = await event.request.json();
  } catch {
    return Response.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const currentSlug = (body.currentSlug ?? "").trim();
  const newRepoUrl = (body.newRepoUrl ?? "").trim();
  if (!currentSlug || !newRepoUrl) {
    return Response.json(
      { error: "Both currentSlug and newRepoUrl are required." },
      { status: 400 },
    );
  }

  const updated = await transferProjectPath({
    currentSlug,
    newRepoUrl,
    actorId: session.userId,
  });
  if (!updated) {
    return Response.json({ error: "Project not found." }, { status: 404 });
  }

  return Response.json({
    ok: true,
    project: updated,
    reportUrl: `/projects/${updated.slug}`,
  });
}
