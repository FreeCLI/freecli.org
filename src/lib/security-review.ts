export type SecurityVerdict = "not-configured" | "clean" | "suspicious" | "malicious";

export interface SecurityReviewInput {
  repoUrl: string;
  version: string;
  helpText?: string;
  helpJson?: string;
  manifestSample?: string;
}

export interface SecurityReviewResult {
  status: "skipped" | "completed" | "error";
  provider: "gemini";
  model?: string;
  verdict: SecurityVerdict;
  reasons: string[];
  reviewedAt: string;
}

export interface SecurityReviewProvider {
  review(input: SecurityReviewInput): Promise<SecurityReviewResult>;
}

/**
 * Pluggable Gemini security review connector.
 * Gracefully returns `{ status: "skipped", verdict: "not-configured" }` when
 * `GEMINI_API_KEY` is unset so zero GCP setup is required before enabling it.
 */
export class GeminiSecurityReviewProvider implements SecurityReviewProvider {
  async review(input: SecurityReviewInput): Promise<SecurityReviewResult> {
    const apiKey = process.env.GEMINI_API_KEY?.trim();
    const model = process.env.GEMINI_SECURITY_MODEL?.trim() || "gemini-2.5-flash";
    const reviewedAt = new Date().toISOString();

    if (!apiKey) {
      return {
        status: "skipped",
        provider: "gemini",
        model,
        verdict: "not-configured",
        reasons: ["GEMINI_API_KEY is not configured; using deterministic sandbox checks only."],
        reviewedAt,
      };
    }

    const prompt = [
      "You are reviewing a CLI package submission for obvious malicious indicators.",
      'Reply ONLY with valid JSON: {"verdict":"clean|suspicious|malicious","reasons":["..."]}.',
      `Repo: ${input.repoUrl}`,
      `Version: ${input.version}`,
      input.helpText ? `Help output:\n${input.helpText.slice(0, 4000)}` : "",
      input.helpJson ? `Help JSON:\n${input.helpJson.slice(0, 4000)}` : "",
      input.manifestSample ? `Manifest:\n${input.manifestSample.slice(0, 4000)}` : "",
    ]
      .filter(Boolean)
      .join("\n\n");

    try {
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
        model,
      )}:generateContent?key=${encodeURIComponent(apiKey)}`;
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { responseMimeType: "application/json" },
        }),
      });
      if (!res.ok) {
        return {
          status: "error",
          provider: "gemini",
          model,
          verdict: "not-configured",
          reasons: [`Gemini API returned HTTP ${res.status}.`],
          reviewedAt,
        };
      }
      const body = (await res.json()) as {
        candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
      };
      const text = body.candidates?.[0]?.content?.parts?.[0]?.text ?? "{}";
      const parsed = JSON.parse(text) as { verdict?: string; reasons?: string[] };
      const verdict: SecurityVerdict =
        parsed.verdict === "malicious" ||
        parsed.verdict === "suspicious" ||
        parsed.verdict === "clean"
          ? parsed.verdict
          : "suspicious";
      return {
        status: "completed",
        provider: "gemini",
        model,
        verdict,
        reasons: Array.isArray(parsed.reasons) ? parsed.reasons.map(String) : [],
        reviewedAt,
      };
    } catch (err) {
      return {
        status: "error",
        provider: "gemini",
        model,
        verdict: "not-configured",
        reasons: [`Security review error: ${err instanceof Error ? err.message : String(err)}`],
        reviewedAt,
      };
    }
  }
}

export const defaultSecurityReviewer: SecurityReviewProvider =
  new GeminiSecurityReviewProvider();
