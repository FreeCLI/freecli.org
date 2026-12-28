import { Meta, Title } from "@solidjs/meta";
import { A } from "@solidjs/router";
import { For } from "solid-js";
import { FREECLI_SPECS, type TargetShellRow } from "~/lib/specs";

function statusClass(status: TargetShellRow["status"]) {
  if (status === "Caveat") return "status-pill caveat";
  if (status === "Experimental") return "status-pill experimental";
  return "status-pill";
}

export default function SpecsPage() {
  const basic = FREECLI_SPECS.basic;
  const extended = FREECLI_SPECS.extended;
  const frontier = FREECLI_SPECS.frontier;
  const shims = FREECLI_SPECS.shims;
  const service = FREECLI_SPECS.service;

  return (
    <main class="home-shell">
      <Title>CLI Specifications · FreeCLI</Title>
      <Meta
        name="description"
        content="Three FreeCLI compliance options: Basic (portable subset), Extended (superset of Basic), and Frontier (superset of Extended), plus optional Shims and Service tracks."
      />

      <div class="grid-frame">
        <div class="breadcrumb">
          <A href="/">FreeCLI</A>
          <span>/</span>
          <span>CLI Specifications</span>
        </div>

        {/* Hero */}
        <section class="grid-band product-hero band-dotted-bg" aria-labelledby="specs-hero-heading">
          <p class="eyebrow hue-sky">Open CLI Specifications</p>
          <h1 id="specs-hero-heading">Three Specification Tiers</h1>
          <p class="hero-lede" style={{ "max-width": "48rem" }}>
            FreeCLI gives CLI authors three compliance options. <strong>Basic</strong> is a
            portable <em>subset</em> of capabilities shared across classic shells.{" "}
            <strong>Extended</strong> is a strict <em>superset of Basic</em> that adds
            capability-negotiated rich terminal protocols. <strong>Frontier</strong> is a strict{" "}
            <em>superset of Extended</em> for schema-first tools, live shell compatibility audits,
            and structured pipelines.
          </p>
          <div class="cta">
            <A class="primary" href="/certify">
              Get Certified
            </A>
            <a class="secondary" href="https://docs.freecli.org/freecli/standard-intro.html">
              Full Spec Reference
            </a>
            <A class="secondary" href="/prohelp">
              Explore ProHelp
            </A>
          </div>
        </section>

        {/* Jump Links Bar */}
        <section class="grid-band">
          <div class="band-action-strip" style={{ "border-top": "none" }}>
            <div class="strip-cta">
              <a class="strip-btn secondary" href="#basic">
                Basic 1.0 (FC-B)
              </a>
              <a class="strip-btn secondary" href="#extended">
                Extended 1.0 (FC-E)
              </a>
              <a class="strip-btn secondary" href="#frontier">
                Frontier 0.1 (FC-F)
              </a>
              <a class="strip-btn secondary" href="#tracks">
                Optional Tracks
              </a>
            </div>
            <span class="muted" style={{ "font-family": '"IBM Plex Mono", monospace', "font-size": "0.75rem" }}>
              Basic &sub; Extended &sub; Frontier
            </span>
          </div>
        </section>

        {/* Basic */}
        <section id="basic" class="grid-band spec-detail-section" aria-labelledby="basic-heading">
          <div class="spec-detail-grid">
            <div class="spec-detail-copy" style={{ "border-top": "2px solid var(--fc-green)" }}>
              <div class="spec-detail-meta">
                <span class="tier-tag hue-green">{basic.shortCode} · v{basic.version}</span>
                <span class="muted">{basic.buildMeta}</span>
              </div>
              <h2 id="basic-heading" style={{ margin: 0, "font-size": "1.65rem", "letter-spacing": "-0.025em" }}>
                {basic.title}
              </h2>
              <p>
                A portable <strong>subset</strong> of classic shell capabilities designed so one
                CLI behaves predictably in POSIX shells, PowerShell, and Windows <code>cmd</code>.
                Formerly named <em>SOS (Standard Operating Syntax)</em>.
              </p>
              <ul>
                <li>
                  <strong>NS-15 option grammar:</strong> predictable <code>--long</code> /{" "}
                  <code>-x</code> flags, no banned triple-dash (<code>---flag</code>) syntax.
                </li>
                <li>
                  <strong>Strict dispatch (CD-*):</strong> refuse silent typo guessing; return
                  clear usage errors and exit codes.
                </li>
                <li>
                  <strong>Progressive help (CH-*):</strong> concise blank-run orientation and
                  structured topics instead of scrollback walls (<code>--help/interact</code>{" "}
                  replaces retired <code>?i</code> / <code>-?</code>).
                </li>
                <li>
                  <strong>Concise output &amp; encoding (CO-*, TE-*):</strong> UTF-8 without BOM
                  defaults and indexed logs.
                </li>
                <li>
                  <strong>Config Lifecycle:</strong> one canonical config key name with explicit
                  deprecation windows.
                </li>
              </ul>
              <div class="showcase-links">
                <A href="/tools/config-lifecycle">config-lifecycle &rarr;</A>
                <A href="/prohelp">ProHelp for CH-* &rarr;</A>
              </div>
            </div>

            <div class="spec-table-wrap">
              <p class="spec-table-title">Target Shell &amp; Terminal Matrix</p>
              <table class="spec-table">
                <thead>
                  <tr>
                    <th>Target</th>
                    <th>Status</th>
                    <th>Notes</th>
                  </tr>
                </thead>
                <tbody>
                  <For each={basic.targetShells}>
                    {(row) => (
                      <tr>
                        <td>{row.target}</td>
                        <td>
                          <span class={statusClass(row.status)}>{row.status}</span>
                        </td>
                        <td class="muted">{row.notes}</td>
                      </tr>
                    )}
                  </For>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Extended */}
        <section id="extended" class="grid-band spec-detail-section" aria-labelledby="extended-heading">
          <div class="spec-detail-grid">
            <div class="spec-detail-copy" style={{ "border-top": "2px solid var(--fc-sky)" }}>
              <div class="spec-detail-meta">
                <span class="tier-tag hue-sky">{extended.shortCode} · v{extended.version}</span>
                <span class="muted">extends {extended.extends}</span>
                <span class="muted">{extended.buildMeta}</span>
              </div>
              <h2 id="extended-heading" style={{ margin: 0, "font-size": "1.65rem", "letter-spacing": "-0.025em" }}>
                {extended.title}
              </h2>
              <p>
                A strict <strong>superset of Basic</strong> adding capability-negotiated rich
                terminal protocols. Extended apps render structured components when running inside
                capable hosts and fall back cleanly to ANSI-free output when piped.
              </p>
              <ul>
                <li>
                  <strong>Component Output (<code>FREECLI_UI_PROTOCOL=1</code>):</strong> JSONL
                  blocks for sections, priority-aware resizable tables, notices, and text.
                </li>
                <li>
                  <strong>Live resize reflow:</strong> structured components adapt cleanly when
                  terminal width changes.
                </li>
                <li>
                  <strong>Modern host capabilities:</strong> OSC 8 clickable hyperlinks and
                  TrueColor with clean downgrade when unsupported.
                </li>
                <li>
                  <strong>Pipe safety:</strong> non-TTY stdout stays clean, flat, and parseable.
                </li>
              </ul>
              <div class="showcase-links">
                <A href="/tools/open-terminal">open-terminal host &rarr;</A>
                <A href="/plush">Plush Shell &rarr;</A>
              </div>
            </div>

            <div class="spec-table-wrap">
              <p class="spec-table-title">Target Host Matrix</p>
              <table class="spec-table">
                <thead>
                  <tr>
                    <th>Target</th>
                    <th>Status</th>
                    <th>Notes</th>
                  </tr>
                </thead>
                <tbody>
                  <For each={extended.targetShells}>
                    {(row) => (
                      <tr>
                        <td>{row.target}</td>
                        <td>
                          <span class={statusClass(row.status)}>{row.status}</span>
                        </td>
                        <td class="muted">{row.notes}</td>
                      </tr>
                    )}
                  </For>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Frontier */}
        <section id="frontier" class="grid-band spec-detail-section" aria-labelledby="frontier-heading">
          <div class="spec-detail-grid">
            <div class="spec-detail-copy" style={{ "border-top": "2px solid var(--fc-cyan)" }}>
              <div class="spec-detail-meta">
                <span class="tier-tag hue-cyan">{frontier.shortCode} · v{frontier.version}</span>
                <span class="muted">extends {frontier.extends}</span>
                <span class="muted">{frontier.buildMeta}</span>
              </div>
              <h2 id="frontier-heading" style={{ margin: 0, "font-size": "1.65rem", "letter-spacing": "-0.025em" }}>
                {frontier.title}
              </h2>
              <p>
                A strict <strong>superset of Extended</strong> built for schema-first CLI tooling,
                typed structured pipelines, and native Plush Shell syntax—while still lowering
                cleanly to Basic in classic shells.
              </p>
              <ul>
                <li>
                  <strong>Schema-first <code>--help/json</code>:</strong> exports structured help,
                  declared <code>specs[]</code> versions, and machine-readable topics.
                </li>
                <li>
                  <strong>Dynamic shell compatibility audits:</strong> checks the active shell and
                  terminal via <code>environment.&#123;shell,terminal,status&#125;</code>; stays
                  silent unless an incompatibility is detected.
                </li>
                <li>
                  <strong>Typed AST &amp; lowering:</strong> designed for Plush Shell{" "}
                  <code>frontier</code> mode and structured pipe consumers.
                </li>
                <li>
                  <strong>Fastest path:</strong> wire in <A href="/prohelp">ProHelp</A> to emit
                  Frontier-ready <code>--help/json</code> and live audits automatically.
                </li>
              </ul>
              <div class="showcase-links">
                <A href="/prohelp">Adopt ProHelp &rarr;</A>
                <A href="/plush">Plush Shell reference &rarr;</A>
              </div>
            </div>

            <div class="spec-table-wrap">
              <p class="spec-table-title">Frontier Reference Matrix</p>
              <table class="spec-table">
                <thead>
                  <tr>
                    <th>Target</th>
                    <th>Status</th>
                    <th>Notes</th>
                  </tr>
                </thead>
                <tbody>
                  <For each={frontier.targetShells}>
                    {(row) => (
                      <tr>
                        <td>{row.target}</td>
                        <td>
                          <span class={statusClass(row.status)}>{row.status}</span>
                        </td>
                        <td class="muted">{row.notes}</td>
                      </tr>
                    )}
                  </For>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* ProHelp Reuse Callout */}
        <section class="grid-band" aria-labelledby="specs-prohelp-heading">
          <div class="showcase-row reverse">
            <div class="showcase-media">
              <figure class="shot-frame" style={{ margin: 0 }}>
                <div class="shot-bar">
                  <span>$ prohelp -h · help topics · help info</span>
                  <span>light / dark</span>
                </div>
                <div class="shot-crop prohelp-crop">
                  <img
                    class="shot-light"
                    src="/assets/screenshots/prohelp-usage-light.png"
                    alt="ProHelp usage, topics, and conformance info screens in light theme"
                    loading="lazy"
                  />
                  <img
                    class="shot-dark"
                    src="/assets/screenshots/prohelp-usage-dark.png"
                    alt="ProHelp usage, topics, and conformance info screens in dark theme"
                    loading="lazy"
                  />
                </div>
              </figure>
            </div>
            <div class="showcase-copy">
              <span class="showcase-kicker hue-green">Recommended for Extended &amp; Frontier</span>
              <h3 id="specs-prohelp-heading">Meet the help &amp; audit spec with ProHelp</h3>
              <p>
                Implementing progressive help, <code>--help/json</code>, declared spec matrices,
                and live shell compatibility audits by hand is repetitive.{" "}
                <strong>ProHelp 0.9.0</strong> drops into any CLI in one line and gives you
                spec-compliant output out of the box—plus a CI ship gate via{" "}
                <code>prohelp check --strict</code>.
              </p>
              <div class="showcase-links">
                <A href="/prohelp">Explore ProHelp &rarr;</A>
                <a href="https://github.com/FreeCLI/prohelp">GitHub &rarr;</a>
              </div>
            </div>
          </div>
        </section>

        {/* Optional Tracks */}
        <section id="tracks" class="grid-band spec-detail-section" aria-labelledby="tracks-heading">
          <div class="band-header">
            <p class="eyebrow hue-amber">Optional add-on tracks</p>
            <h2 id="tracks-heading">Shims &amp; Service specifications</h2>
          </div>
          <div class="grid-cols-2">
            <div class="split-cell">
              <div>
                <div class="spec-detail-meta" style={{ "margin-bottom": "0.6rem" }}>
                  <span class="tier-tag hue-amber">{shims.shortCode} · v{shims.version}</span>
                  <span class="muted">{shims.buildMeta}</span>
                </div>
                <h3>{shims.title}</h3>
                <p>{shims.summary}</p>
              </div>
            </div>
            <div class="split-cell">
              <div>
                <div class="spec-detail-meta" style={{ "margin-bottom": "0.6rem" }}>
                  <span class="tier-tag hue-violet">{service.shortCode} · v{service.version}</span>
                  <span class="muted">{service.buildMeta}</span>
                </div>
                <h3>{service.title}</h3>
                <p>{service.summary}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Bottom Certification CTA */}
        <section class="grid-band">
          <div class="band-action-strip" style={{ "border-top": "none" }}>
            <span>
              Ready to validate your CLI against Basic, Extended, or Frontier? Zero manual approval
              queue.
            </span>
            <div class="strip-cta">
              <A class="strip-btn primary" href="/certify">
                Get Certified
              </A>
              <A class="strip-btn secondary" href="/submit">
                Submit a Release
              </A>
              <A class="strip-btn secondary" href="/projects">
                Certified Projects
              </A>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
