import type { APIEvent } from "@solidjs/start/server";
import { getProject } from "~/lib/registry-store";

function escapeXml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function tierColor(tier: string): string {
  if (tier === "frontier") return "#0e7490";
  if (tier === "extended") return "#2563eb";
  if (tier === "basic") return "#15803d";
  return "#64748b";
}

export async function GET(event: APIEvent) {
  const rawSlug = (event.params.slug || "").replace(/\.svg$/i, "");
  const project = await getProject(rawSlug);
  const latest = project?.submissions[0];
  const label = "FreeCLI";
  const value = latest
    ? latest.quarantined
      ? "quarantined"
      : latest.report.badgeLabel
    : "not listed";
  const color = latest?.quarantined
    ? "#b91c1c"
    : tierColor(latest?.report.highestTier ?? "none");

  const leftW = 62;
  const rightW = Math.max(76, value.length * 7 + 16);
  const totalW = leftW + rightW;

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${totalW}" height="20" role="img" aria-label="${escapeXml(
    `${label}: ${value}`,
  )}">
  <linearGradient id="s" x2="0" y2="100%">
    <stop offset="0" stop-color="#fff" stop-opacity=".1"/>
    <stop offset="1" stop-opacity=".1"/>
  </linearGradient>
  <rect rx="3" width="${totalW}" height="20" fill="#0f172a"/>
  <rect rx="3" x="${leftW}" width="${rightW}" height="20" fill="${color}"/>
  <path fill="${color}" d="M${leftW} 0h4v20h-4z"/>
  <rect rx="3" width="${totalW}" height="20" fill="url(#s)"/>
  <g fill="#fff" text-anchor="middle" font-family="Verdana,Geneva,DejaVu Sans,sans-serif" font-size="11">
    <text x="${leftW / 2}" y="14">${escapeXml(label)}</text>
    <text x="${leftW + rightW / 2}" y="14">${escapeXml(value)}</text>
  </g>
</svg>`;

  return new Response(svg, {
    headers: {
      "content-type": "image/svg+xml; charset=utf-8",
      "cache-control": "public, max-age=300",
    },
  });
}
