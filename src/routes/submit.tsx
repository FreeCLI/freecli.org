import { Title } from "@solidjs/meta";
import { A } from "@solidjs/router";
import { createSignal, Show } from "solid-js";

export default function SubmitPage() {
  const [repoUrl, setRepoUrl] = createSignal("");
  const [version, setVersion] = createSignal("");
  const [displayName, setDisplayName] = createSignal("");
  const [helpText, setHelpText] = createSignal("");
  const [helpJson, setHelpJson] = createSignal("");
  const [uiSample, setUiSample] = createSignal("");
  const [submitting, setSubmitting] = createSignal(false);
  const [error, setError] = createSignal<string | null>(null);
  const [savedUrl, setSavedUrl] = createSignal<string | null>(null);
  const [badgeLabel, setBadgeLabel] = createSignal<string | null>(null);
  const [reviewVerdict, setReviewVerdict] = createSignal<string | null>(null);

  const handleSubmit = async (e: Event) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setSavedUrl(null);
    try {
      const res = await fetch("/api/submissions", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          repoUrl: repoUrl(),
          version: version(),
          displayName: displayName() || undefined,
          helpText: helpText(),
          helpJson: helpJson(),
          uiProtocolSample: uiSample(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || `Submission failed (HTTP ${res.status})`);
      } else {
        setSavedUrl(data.reportUrl);
        setBadgeLabel(data.submission?.report?.badgeLabel ?? null);
        setReviewVerdict(data.submission?.securityReview?.verdict ?? null);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main class="portal">
      <Title>Submit Project · FreeCLI</Title>
      <h1>Submit a Project for Automated Certification</h1>
      <p class="portal-lede">
        No manual approval queue: submissions are validated immediately and stored as immutable
        per-version conformance records in Netlify Blobs.
      </p>

      <form class="validator-box" onSubmit={handleSubmit}>
        <label for="repoUrl">Repository URL *</label>
        <input
          id="repoUrl"
          type="url"
          required
          placeholder="https://github.com/FreeCLI/plush"
          value={repoUrl()}
          onInput={(e) => setRepoUrl(e.currentTarget.value)}
        />

        <label for="version">Release Version / Tag *</label>
        <input
          id="version"
          type="text"
          required
          placeholder="v0.5.1"
          value={version()}
          onInput={(e) => setVersion(e.currentTarget.value)}
        />

        <label for="displayName">Display Name (optional)</label>
        <input
          id="displayName"
          type="text"
          placeholder="Plush Shell"
          value={displayName()}
          onInput={(e) => setDisplayName(e.currentTarget.value)}
        />

        <label for="helpText">--help output</label>
        <textarea
          id="helpText"
          placeholder="Paste output of `<tool> --help`..."
          value={helpText()}
          onInput={(e) => setHelpText(e.currentTarget.value)}
        />

        <label for="helpJson">--help/json output (optional)</label>
        <textarea
          id="helpJson"
          placeholder="Paste output of `<tool> --help/json`..."
          value={helpJson()}
          onInput={(e) => setHelpJson(e.currentTarget.value)}
        />

        <label for="uiSample">FREECLI_UI_PROTOCOL JSONL sample (optional, for Extended)</label>
        <textarea
          id="uiSample"
          placeholder='{"v":1,"type":"section","title":"Demo"}'
          value={uiSample()}
          onInput={(e) => setUiSample(e.currentTarget.value)}
        />

        <button type="submit" disabled={submitting()}>
          {submitting() ? "Testing & Recording..." : "Run Checks & Record Result"}
        </button>

        <Show when={error()}>
          <div class="result failure">{error()}</div>
        </Show>

        <Show when={savedUrl()}>
          {(url) => (
            <div class="result success">
              <strong>Recorded: {badgeLabel()}</strong> (Security review:{" "}
              <code>{reviewVerdict()}</code>) — <A href={url()}>View Report &rarr;</A>
            </div>
          )}
        </Show>
      </form>

      <section class="card" style={{ "margin-top": "2rem" }}>
        <h2>Automate with OIDC Trusted Publishing</h2>
        <p class="muted">
          No stored API keys required. Give your release workflow <code>id-token: write</code> and
          POST the GitHub OIDC token (verified cryptographically via GitHub&rsquo;s JWKS) to{" "}
          <code>/api/trusted-publish</code>:
        </p>
        <pre>{`permissions:
  id-token: write
  contents: read

steps:
  - name: Submit FreeCLI conformance report
    run: |
      OIDC_TOKEN=$(curl -fsSL -H "Authorization: bearer $ACTIONS_ID_TOKEN_REQUEST_TOKEN" \\
        "$ACTIONS_ID_TOKEN_REQUEST_URL&audience=freecli.org" | jq -r .value)
      curl -fsSL -X POST https://freecli.org/api/trusted-publish \\
        -H "Authorization: Bearer $OIDC_TOKEN" \\
        -H "Content-Type: application/json" \\
        -d "$(jq -n --arg v "$GITHUB_REF_NAME" --arg hj "$(./my-tool --help/json)" '{version: $v, helpJson: $hj}')"`}</pre>

        <h3>Or Register via GitHub Release Webhook</h3>
        <p class="muted">
          Point a GitHub <code>release</code> webhook at <code>/api/webhooks/github</code> with
          content type <code>application/json</code> and configure{" "}
          <code>GITHUB_WEBHOOK_SECRET</code> for HMAC-SHA256 verification.
        </p>
      </section>
    </main>
  );
}
