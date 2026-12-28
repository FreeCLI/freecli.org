import { Meta, Title } from "@solidjs/meta";
import { A } from "@solidjs/router";

export default function Home() {
  return (
    <main class="home-shell">
      <Title>FreeCLI</Title>
      <Meta
        name="description"
        content="Standards, automated certification, and companion tools for predictable CLIs and structured shells."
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
              <span class="hero-pill">Open CLI Specifications</span>
            </div>

            <h1 id="hero-heading">Predictable CLIs for modern &amp; classic shells.</h1>
            <p class="hero-lede">
              Command-line tools still mix data with display formatting, guess silently at typos,
              and dump walls of scrollback. FreeCLI publishes tiered CLI standards (
              <strong>Basic &sub; Extended &sub; Frontier</strong>), certifies tools automatically,
              and ships companion tooling around structured shells like{" "}
              <a href="https://www.nushell.sh/">Nushell</a> and{" "}
              <a href="https://plush.freecli.org/">Plush Shell</a>.
            </p>

            <div class="cta">
              <A class="primary" href="/certify">
                Get Certified
              </A>
              <a class="secondary" href="https://docs.freecli.org/">
                Read Docs
              </a>
              <A class="secondary" href="/projects">
                Browse Projects
              </A>
              <a class="secondary" href="https://github.com/FreeCLI">
                GitHub
              </a>
            </div>
          </div>

          <div class="hero-visual" aria-label="Example FreeCLI conformance output">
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
                <span class="term-cmd hue-amber">$ prohelp help info</span>
                <span class="term-pill">FC-F 0.1</span>
              </div>
              <div class="term-body">
                <div class="term-line">
                  <span class="term-check hue-green" aria-hidden="true">✓</span>
                  <span class="term-spec">FreeCLI Basic 1.0.0</span>
                  <span class="term-code hue-green">FC-B</span>
                  <span class="term-meta">POSIX / PowerShell / cmd portable</span>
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
                <A href="/certify">Run instant conformance check &rarr;</A>
              </div>
            </div>
          </div>
        </section>

        {/* Band 2: Tiered Specification Matrix */}
        <section class="grid-band" aria-labelledby="specs-heading">
          <div class="band-header">
            <p class="eyebrow hue-sky">01 / Specification tiers</p>
            <h2 id="specs-heading">Three proper supersets. One conformance pipeline.</h2>
          </div>

          <div class="grid-cols-3">
            <article class="tier-cell tier-basic">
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
              <p>
                Portable flags, strict command dispatch, concise default output with indexed logs,
                progressive help, and UTF-8 defaults. Formerly called <em>SOS</em>.
              </p>
              <div class="tier-targets">
                <strong>Targets:</strong> sh, bash, zsh, pwsh, cmd
              </div>
            </article>

            <article class="tier-cell tier-extended">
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
              <p>
                Capability-negotiated rich terminal protocols (<code>FREECLI_UI_PROTOCOL</code>)
                for structured tables, progress bars, and hyperlinks that degrade cleanly in pipes.
              </p>
              <div class="tier-targets">
                <strong>Adds:</strong> interactive TTY negotiation
              </div>
            </article>

            <article class="tier-cell tier-frontier">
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
              <p>
                Schema-first <code>--help/json</code>, declared spec matrices, dynamic active-shell
                compatibility audits, and native structured pipelines.
              </p>
              <div class="tier-targets">
                <strong>Reference:</strong> plush 0.5.1, prohelp 0.9.0
              </div>
            </article>
          </div>

          <div class="band-strip">
            <span>
              Optional add-on tracks cover <strong>Shims</strong> (version-pinned dispatch) and{" "}
              <strong>Service</strong> (long-running CLI daemons).
            </span>
            <div class="band-strip-links">
              <a href="https://docs.freecli.org/freecli/standard-intro.html">Read the specs &rarr;</a>
              <A href="/certify">Get Certified &rarr;</A>
            </div>
          </div>
        </section>

        {/* Band 3: Visual Product Showcases */}
        <section class="grid-band" aria-labelledby="practice-heading">
          <div class="band-header">
            <p class="eyebrow hue-violet">02 / In practice</p>
            <h2 id="practice-heading">Built in the open, verified in real terminals.</h2>
          </div>

          {/* Showcase A: ProHelp */}
          <div class="showcase-row">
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
                Progressive Help Engine
              </span>
              <h3>ProHelp</h3>
              <p>
                Driven by authored KDL help schemas instead of dumping every flag at once. ProHelp
                renders clean blank-run orientation, machine-readable <code>--help/json</code>, and
                dynamic shell compatibility audits that stay silent unless an incompatibility is
                detected.
              </p>
              <div class="showcase-links">
                <a href="https://github.com/FreeCLI/prohelp">FreeCLI/prohelp &rarr;</a>
                <A href="/projects/freecli/prohelp">Certification record &rarr;</A>
              </div>
            </div>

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
          </div>

          {/* Showcase B: Plush Shell */}
          <div class="showcase-row reverse">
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

            <div class="showcase-copy">
              <span class="showcase-kicker hue-violet">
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
                  <polyline points="4 17 10 11 4 5" />
                  <line x1="12" y1="19" x2="20" y2="19" />
                </svg>
                Frontier Reference Shell
              </span>
              <h3>Plush Shell</h3>
              <p>
                Structured shells pass typed tables between commands and format them for display
                only at the edge. Plush pairs modern hairline prompt chrome and interactive menus
                with version-pinned entrypoint dispatch and strict compatibility reporting.
              </p>
              <div class="showcase-links">
                <a href="https://plush.freecli.org/">plush.freecli.org &rarr;</a>
                <a href="https://docs.freecli.org/shell-architecture/">Shell architecture &rarr;</a>
              </div>
            </div>
          </div>
        </section>

        {/* Band 4: Ecosystem / Tools Matrix */}
        <section class="grid-band" aria-labelledby="tools-heading">
          <div class="band-header">
            <p class="eyebrow hue-amber">03 / Ecosystem</p>
            <h2 id="tools-heading">Specs, libraries, and companion utilities.</h2>
          </div>

          <div class="tools-grid">
            <div class="tool-cell">
              <div class="tool-head">
                <svg
                  class="hue-sky"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.75"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                  <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
                </svg>
                <span class="tool-title">
                  <a href="https://docs.freecli.org/">Docs Hub</a>
                </span>
              </div>
              <p>
                FreeCLI Basic, Extended, and Frontier specs, optional Shims and Service tracks,
                automated certification guides, and tool manuals.
              </p>
            </div>

            <div class="tool-cell">
              <div class="tool-head">
                <svg
                  class="hue-violet"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.75"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <rect x="2" y="3" width="20" height="14" rx="2" />
                  <line x1="8" y1="21" x2="16" y2="21" />
                  <line x1="12" y1="17" x2="12" y2="21" />
                </svg>
                <span class="tool-title">
                  <a href="https://github.com/FreeCLI/shell-architecture">shell-architecture</a>
                </span>
              </div>
              <p>
                Specs covering structured pipelines, version dispatch, structured compiler runs,
                and separate command channels.
              </p>
            </div>

            <div class="tool-cell">
              <div class="tool-head">
                <svg
                  class="hue-green"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.75"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="10" />
                  <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                  <line x1="12" y1="17" x2="12.01" y2="17" />
                </svg>
                <span class="tool-title">
                  <a href="https://github.com/FreeCLI/prohelp">prohelp</a>
                </span>
              </div>
              <p>
                Progressive CLI help engine and shell help command, driven by authored KDL schemas
                with built-in live shell audits.
              </p>
            </div>

            <div class="tool-cell">
              <div class="tool-head">
                <svg
                  class="hue-amber"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.75"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <rect x="4" y="4" width="16" height="16" rx="2" />
                  <line x1="9" y1="9" x2="15" y2="9" />
                  <line x1="9" y1="13" x2="15" y2="13" />
                  <line x1="9" y1="17" x2="12" y2="17" />
                </svg>
                <span class="tool-title">
                  <a href="https://github.com/FreeCLI/about">about</a>
                  {" / "}
                  <a href="https://github.com/FreeCLI/info">info</a>
                </span>
              </div>
              <p>
                Cross-platform machine orientation in one binary, plus a modern terminal reader for
                GNU Info manuals.
              </p>
            </div>

            <div class="tool-cell">
              <div class="tool-head">
                <svg
                  class="hue-coral"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.75"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <polyline points="16 18 22 12 16 6" />
                  <polyline points="8 6 2 12 8 18" />
                </svg>
                <span class="tool-title">
                  <a href="https://github.com/FreeCLI/nu-require">nu-require</a>
                  {" / "}
                  <a href="https://github.com/FreeCLI/nu-emit">nu-emit</a>
                </span>
              </div>
              <p>
                Require or relaunch commands under Nushell, and emit structured JSONL rows cleanly
                from C.
              </p>
            </div>

            <div class="tool-cell">
              <div class="tool-head">
                <svg
                  class="hue-cyan"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.75"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="18" cy="5" r="3" />
                  <circle cx="6" cy="12" r="3" />
                  <circle cx="18" cy="19" r="3" />
                  <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
                  <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
                </svg>
                <span class="tool-title">
                  <a href="https://github.com/FreeCLI/project-map">project-map</a>
                  {" & "}
                  <a href="https://docs.freecli.org/tools/">more</a>
                </span>
              </div>
              <p>
                Stack detection across directory trees, config-lifecycle checks, desktop-promoted
                prompts, and version dispatch prototypes.
              </p>
            </div>
          </div>
        </section>

        {/* Band 5: Sister Orgs & Get Certified Split */}
        <section class="grid-band grid-cols-2" aria-labelledby="sibling-heading">
          <div class="split-cell">
            <div>
              <p class="eyebrow hue-coral">04 / Collaboration</p>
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
              <p class="eyebrow hue-cyan">05 / Conformance</p>
              <h2>Ready to certify your CLI?</h2>
              <p>
                No manual approval queue. Validate right in your browser, submit via the web form,
                publish automatically with GitHub OIDC Trusted Publishing, or wire a release
                webhook to record per-version badges.
              </p>
            </div>
            <div class="cta" style={{ "margin-top": "0" }}>
              <A class="primary" href="/certify">
                Get Certified
              </A>
              <A class="secondary" href="/submit">
                Submit a Release
              </A>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
