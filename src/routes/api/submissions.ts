import type { APIEvent } from "@solidjs/start/server";
import { validateConformance } from "~/lib/conformance";
import { listProjects, recordSubmission } from "~/lib/registry-store";
import { defaultSecurityReviewer } from "~/lib/security-review";

export async function GET() {
  const projects = await listProjects(false);
  return Response.json({ projects });
}

export async function POST(event: APIEvent) {
  let body: {
    repoUrl?: string;
    displayName?: string;
    description?: string;
    version?: string;
    commitSha?: string;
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

  const repoUrl = (body.repoUrl ?? "").trim();
  const version = (body.version ?? "").trim();
  if (!repoUrl || !version) {
    return Response.json(
      { error: "Both repoUrl and version are required." },
      { status: 400 },
    );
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
    displayName: body.displayName,
    description: body.description,
    version,
    commitSha: body.commitSha,
    source: "web",
    report,
    securityReview,
  });

  return Response.json(
    {
      project,
      submission: project.submissions[0],
      reportUrl: `/projects/${project.slug}`,
    },
    { status: 201 },
  );
}
