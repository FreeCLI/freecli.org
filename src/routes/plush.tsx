import { Meta, Title } from "@solidjs/meta";
import { A } from "@solidjs/router";

export default function PlushPage() {
  return (
    <main class="home-shell">
      <Title>Plush Shell · FreeCLI</Title>
      <Meta
        name="description"
        content="Plush Shell (plush) is the FreeCLI Frontier reference UI shell with dual-channel component output, hairline prompt dividers, click-enabled menus, and compatibility modes."
      />

      <div class="grid-frame">
        <div class="breadcrumb">
          <A href="/">FreeCLI</A>
          <span>/</span>
          <span>Plush Shell</span>
        </div>

        {/* Hero */}
        <section class="grid-band hero-band band-dotted-bg" aria-labelledby="plush-heading">
          <div class="hero-copy">
            <div class="hero-brand-row">
              <img
                class="product-mark"
                src="/assets/plush-mark.svg"
                width="48"
                height="48"
                alt="Plush Shell"
              />
              <span class="hero-pill hue-violet">Reference UI Shell · v0.5.1</span>
            </div>
            <h1 id="plush-heading">Plush Shell</h1>
            <p class="hero-lede">
              The <strong>FreeCLI Frontier</strong> reference shell written in D. Plush pairs a
              calm hairline prompt divider, hover-only Explorer links, and interactive menus with
              dual-channel component output (<code>FREECLI_UI_PROTOCOL=1</code>) and compatibility
              modes.
            </p>
            <div class="cta">
              <a class="primary" href="https://github.com/FreeCLI/plush/releases/latest">
                Get Plush v0.5.1
              </a>
              <a class="secondary" href="https://docs.freecli.org/shell-architecture/plush/">
                Architecture Docs
              </a>
              <A class="secondary" href="/projects/freecli/plush">
                Certification Record
              </A>
            </div>
          </div>

          <div class="hero-visual">
            <figure class="shot-frame dark-chrome" style={{ margin: 0 }}>
              <div class="shot-bar">
                <span>$ plush · FreeCLI Frontier reference shell</span>
                <span>Plush Calm (#0B0E12)</span>
              </div>
              <div class="shot-crop contain-crop">
                <img
                  src="/assets/screenshots/plush-overview-dark.png"
                  alt="Plush Shell reference overview showing prompt divider, hover-only Explorer link, interactive language menu, and Plush Calm palette"
                />
              </div>
            </figure>
          </div>
        </section>

        {/* Core Capabilities */}
        <section class="grid-band" aria-labelledby="plush-features-heading">
          <div class="band-header">
            <p class="eyebrow hue-violet">Capabilities</p>
            <h2 id="plush-features-heading">Designed for structured output and calm sessions.</h2>
          </div>

          <div class="grid-cols-3">
            <article class="tier-cell">
              <span class="tier-tag hue-cyan" style={{ "align-self": "flex-start" }}>
                FREECLI_UI_PROTOCOL=1
              </span>
              <h3>Dual-channel component output</h3>
              <p>
                Interactive commands receive structured JSONL streams for sections, resizable
                priority tables, notices, and text—reflowing live on terminal resize and emitting
                ANSI-free TSV/text when piped.
              </p>
            </article>

            <article class="tier-cell">
              <span class="tier-tag hue-violet" style={{ "align-self": "flex-start" }}>
                Interactive Chrome
              </span>
              <h3>Hairline prompt &amp; click menus</h3>
              <p>
                A quiet divider separates prior output from each prompt with clickable{" "}
                <code>Settings</code> (Language &amp; Clicks), regional <code>lang</code> selection,
                and hover-only <code>file:///</code> Explorer folder links.
              </p>
            </article>

            <article class="tier-cell">
              <span class="tier-tag hue-green" style={{ "align-self": "flex-start" }}>
                Syntax Modes
              </span>
              <h3>Frontier default, Basic ready</h3>
              <p>
                Defaults to <code>frontier</code> mode and supports <code>basic</code>{" "}
                compatibility, with planned <code>nu</code> and <code>bash</code> compatibility
                modes. Certified against Basic 1.0, Extended 1.0, and Frontier 0.1.
              </p>
            </article>
          </div>
        </section>

        {/* Install & Quickstart */}
        <section class="grid-band spec-detail-grid" aria-labelledby="plush-install-heading">
          <div class="spec-detail-copy">
            <p class="eyebrow hue-amber">Quickstart</p>
            <h2 id="plush-install-heading" style={{ margin: 0, "font-size": "1.5rem" }}>
              Run Plush locally
            </h2>
            <p>
              Install prebuilt binaries from{" "}
              <a href="https://github.com/FreeCLI/plush/releases/latest">GitHub Releases</a>, or
              build from source with LDC and DUB. The Windows Terminal fragment ships the toned-down{" "}
              <strong>Plush Calm</strong> 16-color scheme (<code>#0B0E12</code>).
            </p>
            <ul>
              <li>
                <code>plush</code> launches the interactive shell (legacy alias <code>osh</code>).
              </li>
              <li>
                <code>plush -help</code> prints progressive help; <code>plush -help/interact</code>{" "}
                opens the interactive help viewer.
              </li>
              <li>
                <code>ui demo</code>, <code>ui reflow</code>, and <code>ls</code> showcase live
                structured component rendering.
              </li>
              <li>
                <code>reload</code> and <code>env reload</code> refresh OS environment variables and{" "}
                <code>PATH</code> in-process with secret-value redaction and session preservation.
              </li>
              <li>
                <code>lang</code> switches regional display/input language and saves to{" "}
                <code>config.kdl</code>.
              </li>
            </ul>
          </div>

          <div class="spec-table-wrap">
            <p class="spec-table-title">Build &amp; Run Commands</p>
            <pre class="code-panel">{`# Build from source
git clone https://github.com/FreeCLI/plush
cd plush
dub build --compiler=ldc2
dub test --compiler=ldc2

# Run help or interactive shell
dub run -- -help
dub run

# Install Windows Terminal Plush Calm fragment
pwsh -File tools/install-windows-terminal-fragment.ps1`}</pre>
          </div>
        </section>

        {/* Related Links Strip */}
        <section class="grid-band">
          <div class="band-action-strip" style={{ "border-top": "none" }}>
            <span class="muted">
              Plush implements <strong>FreeCLI Basic 1.0</strong>, <strong>Extended 1.0</strong>,
              and <strong>Frontier 0.1</strong>.
            </span>
            <div class="strip-cta">
              <A class="strip-btn primary" href="/specs#frontier">
                Read Frontier spec
              </A>
              <A class="strip-btn secondary" href="/prohelp">
                Explore ProHelp
              </A>
              <A class="strip-btn secondary" href="/tools/reload">
                reload CLI
              </A>
              <A class="strip-btn secondary" href="/tools/open-terminal">
                open-terminal host
              </A>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
