import { Meta, Title } from "@solidjs/meta";
import { A } from "@solidjs/router";

export default function Home() {
  return (
    <main class="shell">
      <Title>FreeCLI</Title>
      <Meta
        name="description"
        content="Standards, automated certification, and companion tools for predictable CLIs and structured shells."
      />
      <section class="hero">
        <img
          class="mark"
          src="/assets/logo-mark-plate.svg"
          width="256"
          height="256"
          alt="FreeCLI"
        />
        <h1>FreeCLI</h1>
        <p class="tag">Standards and companion tools for predictable CLIs.</p>
        <p class="tag-sub">
          Command-line tools still mix data with display formatting, guess silently at typos, and
          dump walls of scrollback. We write practical tiered CLI standards, certify tools
          automatically, and build companion utilities around structured shells like{" "}
          <a href="https://www.nushell.sh/">Nushell</a>.
        </p>
        <div class="cta">
          <a class="primary" href="https://docs.freecli.org/">
            Docs
          </a>
          <A class="secondary" href="/certify">
            Certification
          </A>
          <A class="secondary" href="/projects">
            Projects
          </A>
          <a class="secondary" href="/news/">
            News
          </a>
          <a class="secondary" href="https://github.com/FreeCLI">
            GitHub
          </a>
        </div>
      </section>

      <section class="story" aria-labelledby="care-heading">
        <h2 id="care-heading">What we work on</h2>
        <ul class="idea-list">
          <li>
            <strong>Tiered, open CLI specs (Basic &rarr; Extended &rarr; Frontier)</strong>
            <strong>FreeCLI Basic 1.0</strong> covers cross-shell portable flags, strict command
            dispatch, concise default output with indexed logs, progressive help, and UTF-8
            defaults (formerly called SOS). <strong>FreeCLI Extended 1.0</strong> adds
            capability-negotiated rich terminal protocols without breaking pipes.{" "}
            <strong>FreeCLI Frontier 0.1</strong> adds schema-first tools and modern native shell
            syntax. Each app declares its spec versions and audits the active shell dynamically.
            <span class="idea-more">
              <a href="https://docs.freecli.org/freecli/standard-intro.html">Read the specs</a>
              {" · "}
              <A href="/certify">Check conformance</A>
            </span>
          </li>
          <li>
            <strong>Structured data in pipes</strong>
            Classic shells force stdout to double as both a human layout and a data stream, so
            pipelines break whenever formatting changes. Structured shells pass typed tables
            between commands and only format them for display at the end. We ship{" "}
            <a href="https://plush.freecli.org/">Plush Shell</a> (<code>plush</code>) as the FreeCLI
            Frontier reference shell and publish architecture specs and companion libraries around it.
            <span class="idea-more">
              <a href="https://docs.freecli.org/shell-architecture/">Shell architecture</a>
            </span>
          </li>
          <li>
            <strong>Running the version a project asks for</strong>
            Version pins like <code>.nvmrc</code> or <code>engines.node</code> do nothing on their
            own if hitting Enter still runs the wrong global binary. When you invoke a command
            inside a pinned project, the entrypoint should install the missing version if needed
            and re-run that command under it, without changing your machine default.
            <span class="idea-more">
              <a href="https://docs.freecli.org/shell-architecture/entrypoint-dispatch.html">
                Shell pains
              </a>
            </span>
          </li>
        </ul>
      </section>

      <section class="story" aria-labelledby="exists-heading">
        <h2 id="exists-heading">Docs and tools</h2>
        <ul class="catalog">
          <li>
            <span class="catalog-title">
              <a href="https://docs.freecli.org/">Docs</a>
            </span>
            <span>
              FreeCLI Basic, Extended, and Frontier specs, optional Shims and Service tracks,
              automated certification, and tool manuals.
            </span>
          </li>
          <li>
            <span class="catalog-title">
              <a href="https://github.com/FreeCLI/shell-architecture">shell-architecture</a>
            </span>
            <span>
              Specs covering structured pipelines, version dispatch, structured compiler runs, and
              separate command channels.
            </span>
          </li>
          <li>
            <span class="catalog-title">
              <a href="https://github.com/FreeCLI/prohelp">prohelp</a>
            </span>
            <span>
              Progressive CLI help engine and shell help command, driven by authored schemas instead
              of dumping every flag at once.
            </span>
          </li>
          <li>
            <span class="catalog-title">
              <a href="https://github.com/FreeCLI/about">about</a>
              {" / "}
              <a href="https://github.com/FreeCLI/info">info</a>
            </span>
            <span>
              Cross-platform machine orientation in one binary, plus a modern terminal reader for
              GNU Info manuals.
            </span>
          </li>
          <li>
            <span class="catalog-title">
              <a href="https://github.com/FreeCLI/nu-require">nu-require</a>
              {" / "}
              <a href="https://github.com/FreeCLI/nu-emit">nu-emit</a>
            </span>
            <span>
              Require or relaunch commands under Nushell, and emit structured JSONL rows from C.
            </span>
          </li>
          <li>
            <span class="catalog-title">
              <a href="https://github.com/FreeCLI/project-map">project-map</a>
            </span>
            <span>
              Detect technology stacks in a directory tree and group files by role, shipped as a D
              library, CLI, and Nushell module.
            </span>
          </li>
          <li>
            <span class="catalog-title">
              <a href="https://docs.freecli.org/tools/">More tools</a>
            </span>
            <span>
              Config key lifecycle checks (config-lifecycle), desktop-promoted prompts
              (terminal-gui-prompts), and early command-namespace prototypes (name, install,
              versions, isolate).
            </span>
          </li>
        </ul>
      </section>

      <section class="story" aria-labelledby="sibling-heading">
        <h2 id="sibling-heading">How we fit with DevCentr and HCI Nerdz</h2>
        <p class="lede">
          FreeCLI works alongside two sister organizations.{" "}
          <a href="https://devcentr.org">DevCentr</a> handles developer environments, orchestration,
          and toolchain lifecycle management.{" "}
          <a href="https://hci-nerdz.github.io/">HCI Nerdz</a> focuses on interface and UX design
          outside the shell. FreeCLI owns the command-line layer: how tools parse arguments,
          structure output, report errors, and integrate with shells.
        </p>
        <p class="story-more">
          <a href="https://docs.devcentr.org/general-knowledge/explanation/infrastructure/toolchain-management/">
            Toolchain Management
          </a>
          {" · "}
          <a href="https://docs.freecli.org/freecli/philosophy.html">Philosophy</a>
        </p>
      </section>
    </main>
  );
}
