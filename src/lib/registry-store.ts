import { readFile, writeFile, mkdir } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { getStore } from "@netlify/blobs";
import type { ConformanceReport } from "./conformance";
import type { SecurityReviewResult } from "./security-review";

export interface TrustedPublisherConfig {
  provider: "github-actions";
  repository: string;
  workflow: string;
  environment?: string;
}

export interface VersionSubmission {
  version: string;
  commitSha?: string;
  submittedAt: string;
  source: "web" | "webhook" | "trusted-publisher";
  report: ConformanceReport;
  securityReview: SecurityReviewResult;
  quarantined: boolean;
}

export interface CertifiedProject {
  slug: string;
  repoUrl: string;
  displayName: string;
  description?: string;
  ownerId?: string;
  trustedPublishers: TrustedPublisherConfig[];
  submissions: VersionSubmission[];
  updatedAt: string;
}

interface StoreShape {
  schemaVersion: 1;
  projects: Record<string, CertifiedProject>;
}

const DEFAULT_STORE: StoreShape = {
  schemaVersion: 1,
  projects: {},
};

const BLOB_STORE_NAME = "freecli-certifications";
const BLOB_KEY = "registry-v1";

function useNetlifyBlobs(): boolean {
  return Boolean(process.env.NETLIFY || process.env.NETLIFY_BLOBS_CONTEXT);
}

function storePath(): string {
  const configured = process.env.FREECLI_CERT_STORE_PATH?.trim();
  return resolve(configured || ".data/certifications.json");
}

export function normalizeRepoSlug(repoUrl: string): string {
  const trimmed = repoUrl.trim().replace(/\.git$/i, "").replace(/\/+$/, "");
  try {
    const u = new URL(trimmed);
    const cleanPath = u.pathname.replace(/^\/+|\/+$/g, "");
    return `${u.hostname.toLowerCase()}/${cleanPath.toLowerCase()}`;
  } catch {
    return trimmed
      .replace(/^https?:\/\//i, "")
      .replace(/^\/+|\/+$/g, "")
      .toLowerCase();
  }
}

async function readStore(): Promise<StoreShape> {
  if (useNetlifyBlobs()) {
    try {
      const store = getStore({ name: BLOB_STORE_NAME, consistency: "strong" });
      const parsed = (await store.get(BLOB_KEY, { type: "json" })) as StoreShape | null;
      if (parsed && typeof parsed === "object" && parsed.projects) {
        return parsed;
      }
      return { ...DEFAULT_STORE, projects: {} };
    } catch {
      return { ...DEFAULT_STORE, projects: {} };
    }
  }

  const path = storePath();
  try {
    const raw = await readFile(path, "utf8");
    const parsed = JSON.parse(raw) as StoreShape;
    if (parsed && typeof parsed === "object" && parsed.projects) {
      return parsed;
    }
  } catch {
    // Missing or unreadable store starts empty.
  }
  return { ...DEFAULT_STORE, projects: {} };
}

async function writeStore(store: StoreShape): Promise<void> {
  if (useNetlifyBlobs()) {
    const blobStore = getStore({ name: BLOB_STORE_NAME, consistency: "strong" });
    await blobStore.setJSON(BLOB_KEY, store);
    return;
  }

  const path = storePath();
  await mkdir(dirname(path), { recursive: true });
  await writeFile(path, JSON.stringify(store, null, 2) + "\n", "utf8");
}

export async function listProjects(includeQuarantined = false): Promise<CertifiedProject[]> {
  const store = await readStore();
  return Object.values(store.projects)
    .filter((p) => {
      if (includeQuarantined) return true;
      const latest = p.submissions[0];
      return !latest || !latest.quarantined;
    })
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}

export async function getProject(slug: string): Promise<CertifiedProject | null> {
  const store = await readStore();
  const key = normalizeRepoSlug(slug);
  return store.projects[key] ?? null;
}

export async function recordSubmission(params: {
  repoUrl: string;
  displayName?: string;
  description?: string;
  version: string;
  commitSha?: string;
  source: VersionSubmission["source"];
  report: ConformanceReport;
  securityReview: SecurityReviewResult;
}): Promise<CertifiedProject> {
  const store = await readStore();
  const slug = normalizeRepoSlug(params.repoUrl);
  const now = new Date().toISOString();
  const existing = store.projects[slug];
  const quarantined = params.securityReview.verdict === "malicious";

  const entry: VersionSubmission = {
    version: params.version.trim(),
    commitSha: params.commitSha?.trim() || undefined,
    submittedAt: now,
    source: params.source,
    report: params.report,
    securityReview: params.securityReview,
    quarantined,
  };

  const project: CertifiedProject = existing
    ? {
        ...existing,
        repoUrl: params.repoUrl.trim(),
        displayName: params.displayName?.trim() || existing.displayName,
        description: params.description?.trim() || existing.description,
        submissions: [entry, ...existing.submissions.filter((s) => s.version !== entry.version)],
        updatedAt: now,
      }
    : {
        slug,
        repoUrl: params.repoUrl.trim(),
        displayName: params.displayName?.trim() || slug.split("/").pop() || slug,
        description: params.description?.trim() || undefined,
        trustedPublishers: [],
        submissions: [entry],
        updatedAt: now,
      };

  store.projects[slug] = project;
  await writeStore(store);
  return project;
}

export async function transferProjectPath(params: {
  currentSlug: string;
  newRepoUrl: string;
  actorId: string;
}): Promise<CertifiedProject | null> {
  const store = await readStore();
  const oldKey = normalizeRepoSlug(params.currentSlug);
  const newKey = normalizeRepoSlug(params.newRepoUrl);
  const existing = store.projects[oldKey];
  if (!existing) return null;

  const updated: CertifiedProject = {
    ...existing,
    slug: newKey,
    repoUrl: params.newRepoUrl.trim(),
    ownerId: existing.ownerId || params.actorId,
    updatedAt: new Date().toISOString(),
  };

  if (oldKey !== newKey) {
    delete store.projects[oldKey];
  }
  store.projects[newKey] = updated;
  await writeStore(store);
  return updated;
}
