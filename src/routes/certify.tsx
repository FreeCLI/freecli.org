import { Title } from "@solidjs/meta";
import { A } from "@solidjs/router";
import { createSignal, For, Show } from "solid-js";
import { FREECLI_SPECS, validateConformance, type ConformanceReport } from "~/lib/conformance";

export default function CertifyPage() {
  const [helpText, setHelpText] = createSignal("");
  const [helpJson, setHelpJson] = createSignal("");
  const [report, setReport] = createSignal<ConformanceReport | null>(null);

  const handleValidate = () => {
    setReport(validateConformance({ helpText: helpText(), helpJson: helpJson() }));
  };

  const tiers = [FREECLI_SPECS.basic, FREECLI_SPECS.extended, FREECLI_SPECS.frontier];

  return (
    <main class="portal">
      <Title>Get Certified · FreeCLI</Title>

      <header>
        <div class="cert-logo" aria-label="{FreeCLI}">
          <span class="cert-braces">{"{"}</span>
          <span class="cert-f">F</span>
          <span class="cert-r">r</span>
          <span class="cert-e1">e</span>
          <span class="cert-e2">e</span>
          <span class="cert-c">C</span>
          <span class="cert-l">L</span>
          <span class="cert-i">I</span>
          <span class="cert-braces">{"}"}</span>
        </div>
        <h1>Tiered CLI Conformance &amp; Automated Certification</h1>
        <p class="portal-lede">
          Three specification tiers: <strong>Basic</strong> (a portable subset of shared classic
          shell capabilities), <strong>Extended</strong> (superset of Basic), and{" "}
          <strong>Frontier</strong> (superset of Extended). Each has independent SemVer, a pinned
          Target Shell &amp; Terminal Matrix, and zero manual approval queue. Legacy{" "}
          <code>SOS</code> (<em>Standard Operating Syntax</em>) maps to{" "}
          <strong>FreeCLI Basic 1.0.0</strong>.
        </p>
        <div class="row-gap">
          <A class="btn" href="/submit">
            Submit a Project
          </A>
          <A class="btn secondary" href="/specs">
            Read CLI Specs
          </A>
          <A class="btn secondary" href="/projects">
            Browse Directory
          </A>
        </div>
      </header>

      <section class="tier-grid" aria-label="Specification tiers">
        <For each={tiers}>
          {(spec) => (
            <article class="card">
              <div class="row-gap">
                <span class={`badge ${spec.id}`}>{spec.shortCode}</span>
                <span class="muted">v{spec.version}</span>
              </div>
              <h2 style={{ "margin-top": "0.75rem", "font-size": "1.15rem" }}>{spec.title}</h2>
              <p class="muted">{spec.summary}</p>
              <div class="muted" style={{ "font-family": "monospace", "font-size": "0.8rem" }}>
                {spec.buildMeta}
              </div>
            </article>
          )}
        </For>
      </section>

      <section class="validator-box">
        <h2>Instant Conformance Check</h2>
        <p class="muted">
          Paste <code>--help</code> text and/or <code>--help/json</code> output to evaluate{" "}
          <strong>Basic 1.0.0</strong>, <strong>Extended 1.0.0</strong>, and{" "}
          <strong>Frontier 0.1.0</strong> locally in your browser.
        </p>
        <label for="helpText">--help output</label>
        <textarea
          id="helpText"
          placeholder={"Usage:\n  my-app [command] --help\n\nTopics:\n  info"}
          value={helpText()}
          onInput={(e) => setHelpText(e.currentTarget.value)}
        />
        <label for="helpJson">--help/json output (optional, required for Frontier)</label>
        <textarea
          id="helpJson"
          placeholder='{"name":"my-app","specs":[{"name":"basic","version":"1.0.0"}],"environment":{"shell":"plush","terminal":"windows-terminal","status":"fully-supported"}}'
          value={helpJson()}
          onInput={(e) => setHelpJson(e.currentTarget.value)}
        />
        <button type="button" onClick={handleValidate}>
          Validate Conformance
        </button>

        <Show when={report()}>
          {(rep) => (
            <div class={`result ${rep().overallPassed ? "success" : "failure"}`}>
              <strong>{rep().badgeLabel}</strong> — {rep().summary}
              <table>
                <thead>
                  <tr>
                    <th>Spec</th>
                    <th>Status</th>
                    <th>Checks</th>
                  </tr>
                </thead>
                <tbody>
                  <For each={rep().specs}>
                    {(sp) => (
                      <tr>
                        <td>
                          {sp.title} {sp.version}
                        </td>
                        <td>{sp.passed ? "PASS" : "FAIL"}</td>
                        <td>
                          {sp.checks.filter((c) => c.passed).length}/{sp.checks.length}
                        </td>
                      </tr>
                    )}
                  </For>
                </tbody>
              </table>
            </div>
          )}
        </Show>
      </section>
    </main>
  );
}
