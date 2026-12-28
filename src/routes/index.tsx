import { Meta, Title } from "@solidjs/meta";
import { A } from "@solidjs/router";

export default function Home() {
  return (
    <main class="home-shell">
      <Title>FreeCLI — CLI Shell Innovation and Standards</Title>
      <Meta
        name="description"
        content="A hub for Plush Shell, ProHelp, companion CLI tooling, and the three tiered FreeCLI specifications."
      />

      <div class="grid-frame">
        {/* Band 1: Split Hero */}
        <section class="grid-band hero-band band-dotted-bg" aria-labelledby="hero-heading">
          <div class="hero-copy">
            <div class="hero-brand-row">
              <img
                class="hero-mark logo-on-light"
                src="/assets/logo-mark.svg"
                width="76"
                height="44"
                alt="FreeCLI"
              />
              <img
                class="hero-mark logo-on-dark"
                src="/assets/logo-mark-on-dark.svg"
                width="76"
                height="44"
                alt="FreeCLI"
              />
              <span class="fc-wordmark hero-wordmark" aria-label="FreeCLI">
                <span class="fc-b">{"{"}</span>
                <span class="fc-f">F</span>
                <span class="fc-r">r</span>
                <span class="fc-e1">e</span>
                <span class="fc-e2">e</span>
                <span class="fc-c">C</span>
                <span class="fc-l">L</span>
                <span class="fc-i">I</span>
                <span class="fc-b">{"}"}</span>
              </span>
              <span class="hero-pill">Open CLI Ecosystem</span>
            </div>

            <h1 id="hero-heading">CLI Shell Innovation and Standards</h1>
            <p class="hero-lede">
              A hub for our next-generation <A href="/plush">Plush Shell</A>, CLI framework,{" "}
              <A href="/tools">companion tooling</A>, and{" "}
              <A href="/specs">open CLI specifications</A>. Ship structured terminal experiences,
              progressive help with <A href="/prohelp">ProHelp</A>, and predictable tools across
              every platform.
            </p>

            <div class="cta">
              <A class="primary" href="/plush">
                Get Plush
              </A>
              <A class="secondary" href="/prohelp">
                Explore ProHelp
              </A>
              <A class="secondary" href="/specs">
                CLI Specs
              </A>
              <a class="secondary" href="https://github.com/FreeCLI">
                GitHub
              </a>
            </div>
          </div>

          <div class="hero-visual" aria-label="Plush Shell and FreeCLI conformance snapshot">
            <div class="term-panel">
              <div class="fc-spectrum" aria-hidden="true">
                <span />
                <span />
                <span />
                <span />
                <span />
                <span />
              </div>
              <div class="term-bar">
                <span class="term-dots" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <span class="term-cmd hue-amber">$ plush · prohelp help info</span>
                <span class="term-pill">FC-F 0.1</span>
              </div>
              <div class="term-body">
                <div class="term-line">
                  <span class="term-check hue-green" aria-hidden="true">✓</span>
                  <span class="term-spec">FreeCLI Basic 1.0.0</span>
                  <span class="term-code hue-green">FC-B</span>
                  <span class="term-meta">Portable subset across classic shells</span>
                </div>
                <div class="term-line">
                  <span class="term-check hue-sky" aria-hidden="true">✓</span>
                  <span class="term-spec">FreeCLI Extended 1.0.0</span>
                  <span class="term-code hue-sky">FC-E</span>
                  <span class="term-meta">Rich UI protocol · pipe-safe fallback</span>
                </div>
                <div class="term-line">
                  <span class="term-check hue-cyan" aria-hidden="true">✓</span>
                  <span class="term-spec">FreeCLI Frontier 0.1.0</span>
                  <span class="term-code hue-cyan">FC-F</span>
                  <span class="term-meta">--help/json schema · live shell audit</span>
                </div>
                <div class="term-divider" />
                <div class="term-env">
                  <strong class="hue-violet">Environment:</strong> plush 0.5.1 · Windows Terminal
                  <br />
                  <span class="env-ok">Status: Fully supported (0 warnings)</span>
                </div>
              </div>
              <div class="term-footer">
                <A href="/plush">Explore Plush Shell &rarr;</A>
              </div>
            </div>
          </div>
        </section>

        {/* Band 2: Three Specification Tiers (compact linked compliance options) */}
        <section class="grid-band" aria-labelledby="specs-heading">
          <div class="band-header">
            <p class="eyebrow hue-sky">Compliance options</p>
            <h2 id="specs-heading">Three Specification Tiers</h2>
            <p class="band-sub">
              Choose one of three compliance options for your CLI app. Basic is a portable subset
              of classic shell capabilities; Extended builds on Basic; Frontier builds on Extended.
            </p>
          </div>

          <div class="grid-cols-3">
            <A class="tier-cell tier-link tier-basic" href="/specs#basic">
              <div class="tier-top">
                <svg
                  class="tier-icon"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.75"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <polyline points="4 17 10 11 4 5" />
                  <line x1="12" y1="19" x2="20" y2="19" />
                </svg>
                <span class="tier-tag">FC-B · v1.0.0</span>
              </div>
              <h3>FreeCLI Basic</h3>
              <p>Portable subset of shared shell capabilities across POSIX, PowerShell, and cmd.</p>
              <div class="tier-cta">Read Basic spec &rarr;</div>
            </A>

            <A class="tier-cell tier-link tier-extended" href="/specs#extended">
              <div class="tier-top">
                <svg
                  class="tier-icon"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.75"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <line x1="3" y1="9" x2="21" y2="9" />
                  <line x1="9" y1="21" x2="9" y2="9" />
                </svg>
                <span class="tier-tag">FC-E · v1.0.0</span>
              </div>
              <h3>FreeCLI Extended</h3>
              <p>Superset of Basic adding rich terminal protocols without breaking pipes.</p>
              <div class="tier-cta">Read Extended spec &rarr;</div>
            </A>

            <A class="tier-cell tier-link tier-frontier" href="/specs#frontier">
              <div class="tier-top">
                <svg
                  class="tier-icon"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.75"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <polygon points="12 2 2 7 12 12 22 7 12 2" />
                  <polyline points="2 17 12 22 22 17" />
                  <polyline points="2 12 12 17 22 12" />
                </svg>
                <span class="tier-tag">FC-F · v0.1.0</span>
              </div>
              <h3>FreeCLI Frontier</h3>
              <p>Superset of Extended for schema-first tools, shell audits, and structured pipes.</p>
              <div class="tier-cta">Read Frontier spec &rarr;</div>
            </A>
          </div>

          <div class="band-action-strip">
            <span class="muted">
              Optional add-on tracks cover <strong>Shims</strong> and <strong>Service</strong>{" "}
              management.
            </span>
            <div class="strip-cta">
              <A class="strip-btn primary" href="/specs">
                Use our CLI specifications for your next CLI app
              </A>
              <A class="strip-btn secondary" href="/certify">
                Get Certified
              </A>
            </div>
          </div>
        </section>

        {/* Band 3: Flagship Products (Plush Shell FIRST, ProHelp SECOND) */}
        <section class="grid-band" aria-labelledby="products-heading">
          <div class="band-header">
            <p class="eyebrow hue-violet">Flagship products</p>
            <h2 id="products-heading">Built in the open, verified in real terminals.</h2>
          </div>

          {/* Row A (FIRST): Plush Shell */}
          <div class="showcase-row">
            <div class="showcase-copy">
              <span class="showcase-kicker hue-violet">
                <img src="/assets/plush-mark.svg" width="18" height="18" alt="" />
                Frontier Reference Shell · v0.5.1
              </span>
              <h3>Plush Shell</h3>
              <p>
                Structured shells pass typed tables between commands and format them for display
                only at the edge. Plush pairs a clean hairline prompt divider and interactive
                click menus with dual-channel component output (<code>FREECLI_UI_PROTOCOL=1</code>
                ) and compatibility modes.
              </p>
              <div class="showcase-links">
                <A href="/plush">Get Plush &rarr;</A>
                <A href="/tools/shell-architecture">Shell architecture &rarr;</A>
                <A href="/projects/freecli/plush">Certification &rarr;</A>
              </div>
            </div>

            <div class="showcase-media">
              <figure class="shot-frame dark-chrome" style={{ margin: 0 }}>
                <div class="shot-bar">
                  <span>$ plush · FreeCLI Frontier reference shell</span>
                  <span>dark terminal</span>
                </div>
                <div class="shot-crop plush-crop">
                  <img
                    src="/assets/screenshots/plush-overview-dark.png"
                    alt="Plush Shell interactive language selector and hairline prompt divider"
                    loading="lazy"
                  />
                </div>
              </figure>
            </div>
          </div>

          {/* Row B (SECOND): ProHelp */}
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
              <span class="showcase-kicker hue-green">
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                  <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
                </svg>
                Progressive Help Engine · v0.9.0
              </span>
              <h3>ProHelp</h3>
              <p>
                Driven by authored KDL help schemas instead of dumping every flag at once. ProHelp
                powers clean blank-run orientation, a global shell <code>help</code> wrapper,
                machine-readable <code>--help/json</code>, and live shell compatibility audits
                required by the Extended &amp; Frontier specifications.
              </p>
              <div class="showcase-links">
                <A href="/prohelp">Explore ProHelp &rarr;</A>
                <a href="https://github.com/FreeCLI/prohelp">GitHub &rarr;</a>
                <A href="/projects/freecli/prohelp">Certification &rarr;</A>
              </div>
            </div>
          </div>
        </section>

        {/* Band 4: Why FreeCLI Exists (problem details moved here) */}
        <section class="grid-band" aria-labelledby="why-heading">
          <div class="band-header">
            <p class="eyebrow hue-coral">Why FreeCLI</p>
            <h2 id="why-heading">Why the command-line boundary still breaks.</h2>
          </div>

          <div class="grid-cols-3">
            <div class="problem-cell">
              <span class="problem-index hue-coral">MIXED CHANNELS</span>
              <h3>Display mixed with data</h3>
              <p>
                Command-line tools still mix data with display formatting, so downstream pipelines
                break whenever column widths, color codes, or wording change.
              </p>
            </div>
            <div class="problem-cell">
              <span class="problem-index hue-amber">SILENT FAILURES</span>
              <h3>Guessing &amp; scrollback walls</h3>
              <p>
                Classic tools guess silently at typos, dump walls of unstructured help text, and
                bury actual errors inside long walls of scrollback.
              </p>
            </div>
            <div class="problem-cell">
              <span class="problem-index hue-sky">SHELL DRIFT</span>
              <h3>Version pins &amp; hidden quirks</h3>
              <p>
                Project version pins do nothing when Enter invokes the wrong global binary, and
                encoding or capability quirks go unreported across shells.
              </p>
            </div>
          </div>
        </section>

        {/* Band 5: Internal Projects & Companion Tools Matrix */}
        <section class="grid-band" aria-labelledby="tools-heading">
          <div class="band-header" style={{ display: "flex", "flex-wrap": "wrap", "justify-content": "space-between", "align-items": "flex-end", gap: "1rem" }}>
            <div>
              <p class="eyebrow hue-amber">Tools &amp; architecture</p>
              <h2 id="tools-heading">Companion utilities, libraries, and specs.</h2>
            </div>
            <A class="strip-btn secondary" href="/tools">
              View all tools &rarr;
            </A>
          </div>

          <div class="tools-grid">
            <div class="tool-cell">
              <div class="tool-head">
                <svg class="hue-violet" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <rect x="2" y="3" width="20" height="14" rx="2" />
                  <line x1="8" y1="21" x2="16" y2="21" />
                  <line x1="12" y1="17" x2="12" y2="21" />
                </svg>
                <span class="tool-title">
                  <A href="/tools/shell-architecture">shell-architecture</A>
                </span>
              </div>
              <p>
                Canonical specs covering structured pipelines, version dispatch, Tool Runs, and
                separate command channels.
              </p>
            </div>

            <div class="tool-cell">
              <div class="tool-head">
                <svg class="hue-sky" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M12 2L2 7l10 5 10-5-10-5z" />
                  <path d="M2 17l10 5 10-5" />
                </svg>
                <span class="tool-title">
                  <A href="/tools/shell-framework">shell-framework</A>
                </span>
              </div>
              <p>
                Modular extension host in D with a small, stable C ABI for manifests, discovery,
                registration, and spawning.
              </p>
            </div>

            <div class="tool-cell">
              <div class="tool-head">
                <svg class="hue-cyan" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <rect x="3" y="4" width="18" height="16" rx="2" />
                  <polyline points="7 10 10 12 7 14" />
                  <line x1="12" y1="14" x2="17" y2="14" />
                </svg>
                <span class="tool-title">
                  <A href="/tools/open-terminal">open-terminal</A>
                </span>
              </div>
              <p>
                Multi-mode FreeCLI terminal host exercising FREECLI_UI_PROTOCOL=1 component output
                and live resize reflow.
              </p>
            </div>

            <div class="tool-cell">
              <div class="tool-head">
                <svg class="hue-amber" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <rect x="4" y="4" width="16" height="16" rx="2" />
                  <line x1="9" y1="9" x2="15" y2="9" />
                  <line x1="9" y1="13" x2="15" y2="13" />
                  <line x1="9" y1="17" x2="12" y2="17" />
                </svg>
                <span class="tool-title">
                  <A href="/tools/about">about</A>
                  {" / "}
                  <A href="/tools/info">info</A>
                </span>
              </div>
              <p>
                Cross-platform machine orientation in one binary, plus a modern terminal reader for
                GNU Info manuals.
              </p>
            </div>

            <div class="tool-cell">
              <div class="tool-head">
                <svg class="hue-coral" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <polyline points="16 18 22 12 16 6" />
                  <polyline points="8 6 2 12 8 18" />
                </svg>
                <span class="tool-title">
                  <A href="/tools/nu-require">nu-require</A>
                  {" / "}
                  <A href="/tools/nu-emit">nu-emit</A>
                </span>
              </div>
              <p>
                Require or relaunch commands under Nushell, and emit structured JSONL rows cleanly
                from C.
              </p>
            </div>

            <div class="tool-cell">
              <div class="tool-head">
                <svg class="hue-green" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <circle cx="18" cy="5" r="3" />
                  <circle cx="6" cy="12" r="3" />
                  <circle cx="18" cy="19" r="3" />
                  <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
                  <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
                </svg>
                <span class="tool-title">
                  <A href="/tools/project-map">project-map</A>
                  {" & "}
                  <A href="/tools">more</A>
                </span>
              </div>
              <p>
                Stack detection across directory trees, config-lifecycle checks, and
                desktop-promoted terminal prompts.
              </p>
            </div>
          </div>
        </section>

        {/* Band 6: Sister Orgs & Spec Adoption Split */}
        <section class="grid-band grid-cols-2" aria-labelledby="sibling-heading">
          <div class="split-cell">
            <div>
              <p class="eyebrow hue-coral">Collaboration</p>
              <h2 id="sibling-heading">How FreeCLI fits</h2>
              <p>
                FreeCLI works alongside two sister organizations.{" "}
                <a href="https://devcentr.org">DevCentr</a> handles developer environments,
                orchestration, and toolchain lifecycle management.{" "}
                <a href="https://hci-nerdz.github.io/">HCI Nerdz</a> focuses on interface and UX
                design outside the shell. FreeCLI owns the command-line layer: argument parsing,
                structured output, errors, and shell integration.
              </p>
            </div>
            <p class="story-more">
              <a href="https://docs.devcentr.org/general-knowledge/explanation/infrastructure/toolchain-management/">
                Toolchain Management
              </a>
              {" · "}
              <a href="https://docs.freecli.org/freecli/philosophy.html">Philosophy</a>
            </p>
          </div>

          <div class="split-cell band-dotted-bg">
            <div>
              <p class="eyebrow hue-cyan">Next step</p>
              <h2>Build with FreeCLI</h2>
              <p>
                Start with the tier that fits your target shells—Basic, Extended, or Frontier—then
                run automated certification right in the browser, via GitHub OIDC Trusted
                Publishing, or through a release webhook.
              </p>
            </div>
            <div class="cta" style={{ "margin-top": "0" }}>
              <A class="primary" href="/specs">
                Use our CLI specifications
              </A>
              <A class="secondary" href="/certify">
                Get Certified
              </A>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
