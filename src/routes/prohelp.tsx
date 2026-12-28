import { Meta, Title } from "@solidjs/meta";
import { A } from "@solidjs/router";

export default function ProHelpPage() {
  return (
    <main class="home-shell">
      <Title>ProHelp · FreeCLI</Title>
      <Meta
        name="description"
        content="ProHelp is a schema-driven progressive CLI help engine, global shell help wrapper, --help/json exporter, and live shell compatibility auditor."
      />

      <div class="grid-frame">
        <div class="breadcrumb">
          <A href="/">FreeCLI</A>
          <span>/</span>
          <span>ProHelp</span>
        </div>

        {/* Hero */}
        <section class="grid-band hero-band band-dotted-bg" aria-labelledby="prohelp-heading">
          <div class="hero-copy">
            <div class="hero-brand-row">
              <span class="hero-pill hue-green">Progressive Help Engine · v0.9.0</span>
            </div>
            <h1 id="prohelp-heading">ProHelp</h1>
            <p class="hero-lede">
              Schema-driven progressive help for CLI apps—plus a global shell <code>help</code>{" "}
              wrapper that extends builtins to <code>PATH</code> binaries. Ships{" "}
              <code>--help/json</code> export, CI schema checks, and live shell compatibility
              audits for FreeCLI Basic, Extended, and Frontier compliance.
            </p>
            <div class="cta">
              <a class="primary" href="https://github.com/FreeCLI/prohelp">
                GitHub &amp; Releases
              </a>
              <a class="secondary" href="https://freecli.github.io/prohelp/">
                Explore Docs
              </a>
              <A class="secondary" href="/projects/freecli/prohelp">
                Certification Record
              </A>
            </div>
          </div>

          <div class="hero-visual">
            <figure class="shot-frame" style={{ margin: 0 }}>
              <div class="shot-bar">
                <span>$ prohelp -h · help topics · help info</span>
                <span>light / dark</span>
              </div>
              <div class="shot-crop contain-crop">
                <img
                  class="shot-light"
                  src="/assets/screenshots/prohelp-usage-light.png"
                  alt="ProHelp usage landing page, topic directory, and conformance info screens in light theme"
                />
                <img
                  class="shot-dark"
                  src="/assets/screenshots/prohelp-usage-dark.png"
                  alt="ProHelp usage landing page, topic directory, and conformance info screens in dark theme"
                />
              </div>
            </figure>
          </div>
        </section>

        {/* Visual Showcase 1: Blank Run Welcome */}
        <section class="grid-band">
          <div class="showcase-row">
            <div class="showcase-copy">
              <span class="showcase-kicker hue-green">Intro-First Blank Run</span>
              <h3>Helpful before you know the flags</h3>
              <p>
                Bare invocation prints an unpainted blank line 1, inline <code>֍</code> marker,
                optional app icon (<code>icon</code> or <code>icon from-exe</code>, omitted cleanly
                when unset), title, summary, description, links, <code>&lt;cmd&gt; -h</code>, and{" "}
                <code>help &lt;cmd&gt; &lt;topic&gt;</code> without dumping a wall of flags. It also
                shows a calm <code>ⓘ</code> notice when the global shell <code>help</code> wrapper
                is missing and reports live shell incompatibilities only when present.
              </p>
            </div>
            <div class="showcase-media">
              <figure class="shot-frame" style={{ margin: 0 }}>
                <div class="shot-bar">
                  <span>$ prohelp (installed vs. not installed)</span>
                  <span>light / dark</span>
                </div>
                <div class="shot-crop contain-crop">
                  <img
                    class="shot-light"
                    src="/assets/screenshots/prohelp-welcome-light.png"
                    alt="ProHelp blank-run welcome screen in light theme"
                    loading="lazy"
                  />
                  <img
                    class="shot-dark"
                    src="/assets/screenshots/prohelp-welcome-dark.png"
                    alt="ProHelp blank-run welcome screen in dark theme"
                    loading="lazy"
                  />
                </div>
              </figure>
            </div>
          </div>

          {/* Visual Showcase 2: Color Meaning System */}
          <div class="showcase-row reverse">
            <div class="showcase-media">
              <figure class="shot-frame" style={{ margin: 0 }}>
                <div class="shot-bar">
                  <span>ProHelp Color Meaning System</span>
                  <span>5-tier neutral ladder</span>
                </div>
                <div class="shot-crop contain-crop">
                  <img
                    class="shot-light"
                    src="/assets/screenshots/prohelp-color-system-light.png"
                    alt="ProHelp color meaning system in light theme"
                    loading="lazy"
                  />
                  <img
                    class="shot-dark"
                    src="/assets/screenshots/prohelp-color-system-dark.png"
                    alt="ProHelp color meaning system in dark theme"
                    loading="lazy"
                  />
                </div>
              </figure>
            </div>
            <div class="showcase-copy">
              <span class="showcase-kicker hue-sky">Semantic Hierarchy</span>
              <h3>Quiet palette, app hues left free</h3>
              <p>
                A 5-tier white/grey neutral priority ladder paired with low-saturation Sage Green,
                Teal, and Slate-Teal action tokens keeps help calm and scannable while reserving
                bright hues for your app&rsquo;s own domain output. Also supports{" "}
                <code>PROHELP_COLOR_MODE=16</code> and clean <code>NO_COLOR</code> output.
              </p>
            </div>
          </div>
        </section>

        {/* Authoring & 1-Line Integration */}
        <section class="grid-band spec-detail-grid" aria-labelledby="prohelp-integrate-heading">
          <div class="spec-detail-copy">
            <p class="eyebrow hue-amber">Integration</p>
            <h2 id="prohelp-integrate-heading" style={{ margin: 0, "font-size": "1.5rem" }}>
              Author once, intercept in one line
            </h2>
            <p>
              ProHelp is intentionally <em>not</em> a full CLI framework—it solves progressive help
              cleanly and plugs straight into any existing binary or framework.
            </p>
            <ul>
              <li>
                <code>prohelp init --name myapp</code> generates a starter <code>help.kdl</code>{" "}
                schema immediately (with interactive <code>fill</code> and strict CI{" "}
                <code>check --strict</code>).
              </li>
              <li>
                <code>prohelp wrapper install</code> installs global <code>help &lt;cmd&gt;</code>{" "}
                in bash, zsh, fish, nu, and pwsh (<code>wrapper.pwsh.ps1</code>, with scrollable{" "}
                <code>help pwsh</code> windows and direct <code>Get-Help</code> pass-through).
              </li>
              <li>
                Replaces legacy <code>?i</code> / <code>-?</code> with{" "}
                <code>-help/interact</code> and <code>--help/json</code>.
              </li>
              <li>
                Emits <code>specs[]</code> and dynamic shell compatibility audits required for{" "}
                <strong>FreeCLI Frontier 0.1</strong> certification.
              </li>
            </ul>
          </div>

          <div class="spec-table-wrap">
            <p class="spec-table-title">Authoring Loop &amp; D Drop-In</p>
            <pre class="code-panel">{`# 1. Author & validate help.kdl
prohelp init --name myapp
prohelp fill
prohelp check --strict

# 2. Install global shell help wrapper
prohelp wrapper install

# 3. Drop-in intercept (D)
import prohelp.intercept;

void main(string[] args) {
    if (prohelp.intercept(args)) return;
    // Your CLI parser continues here...
}`}</pre>
          </div>
        </section>

        {/* Spec Strip */}
        <section class="grid-band">
          <div class="band-action-strip" style={{ "border-top": "none" }}>
            <span class="muted">
              Recommended companion for <strong>FreeCLI Basic (CH-*)</strong>,{" "}
              <strong>Extended</strong>, and <strong>Frontier</strong> compliance.
            </span>
            <div class="strip-cta">
              <A class="strip-btn primary" href="/specs#frontier">
                See Frontier spec
              </A>
              <A class="strip-btn secondary" href="/certify">
                Get Certified
              </A>
              <A class="strip-btn secondary" href="/plush">
                Explore Plush Shell
              </A>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
