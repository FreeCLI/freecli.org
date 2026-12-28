export type SyntaxHue = "sky" | "violet" | "green" | "amber" | "coral" | "cyan";
export type RelatedSpecId = "basic" | "extended" | "frontier";

export interface FlagshipProduct {
  slug: "plush" | "prohelp";
  href: string;
  name: string;
  version: string;
  category: string;
  hue: SyntaxHue;
  summary: string;
  repoUrl: string;
  certPath: string;
}

export interface ToolProduct {
  slug: string;
  name: string;
  tagline: string;
  category: string;
  hue: SyntaxHue;
  summary: string;
  problem: string;
  highlights: string[];
  usageTitle: string;
  usageSnippet: string;
  repoUrl: string;
  docsUrl: string;
  certPath?: string;
  relatedSpecs: RelatedSpecId[];
}

export const FLAGSHIP_PRODUCTS: FlagshipProduct[] = [
  {
    slug: "plush",
    href: "/plush",
    name: "Plush Shell",
    version: "v0.5.1",
    category: "Reference UI Shell",
    hue: "violet",
    summary:
      "FreeCLI Frontier reference shell with dual-channel component output, hairline prompt dividers, click-enabled menus, and structured pipe fallbacks.",
    repoUrl: "https://github.com/FreeCLI/plush",
    certPath: "/projects/freecli/plush",
  },
  {
    slug: "prohelp",
    href: "/prohelp",
    name: "ProHelp",
    version: "v0.9.0",
    category: "Progressive Help Engine",
    hue: "green",
    summary:
      "Schema-driven progressive CLI help engine, global shell help wrapper, --help/json exporter, and dynamic shell compatibility auditor.",
    repoUrl: "https://github.com/FreeCLI/prohelp",
    certPath: "/projects/freecli/prohelp",
  },
];

export const TOOL_PRODUCTS: ToolProduct[] = [
  {
    slug: "shell-architecture",
    name: "shell-architecture",
    tagline: "Canonical specs for structured pipelines, Tool Runs, and command channels.",
    category: "Architecture Canon",
    hue: "violet",
    summary:
      "Dual-repo architecture canon separating design intent from runtime implementations. Covers structured tables in pipes, version-pinned entrypoint dispatch, Tool Runs, and dual-channel output.",
    problem:
      "Classic shells treat stdout as both a human layout and a data pipe, mixing compiler diagnostics, interactive prompts, and machine-parsed output in one fragile stream.",
    highlights: [
      "Defines structured pipeline semantics and edge-only display formatting.",
      "Documents version-pinned entrypoint dispatch so project pins always run the right binary.",
      "Specifies Tool Runs for compilers and build systems using separate command channels.",
      "Pairs directly with FreeCLI/shell-framework and Plush Shell without duplicating docs.",
    ],
    usageTitle: "Explore the architecture docs",
    usageSnippet: `# Browse published architecture docs
https://docs.freecli.org/shell-architecture/

# Inspect source specifications
git clone https://github.com/FreeCLI/shell-architecture`,
    repoUrl: "https://github.com/FreeCLI/shell-architecture",
    docsUrl: "https://docs.freecli.org/shell-architecture/",
    relatedSpecs: ["basic", "extended", "frontier"],
  },
  {
    slug: "shell-framework",
    name: "shell-framework",
    tagline: "Modular extension host in D with a small, stable C ABI.",
    category: "Extension Host",
    hue: "sky",
    summary:
      "Manages manifests, discovery, registration, and loading (PATH resolution + CLI spawn) for shell extensions. Written in D with a stable C ABI so any language can plug in cleanly.",
    problem:
      "Shell integrations are usually ad-hoc rc-file snippets with no discovery contract, version checking, or clean cross-language hosting boundary.",
    highlights: [
      "Declarative extension manifests for consistent discovery across shells.",
      "Core registry, validation, and spawn APIs implemented in D.",
      "Stable C ABI boundary enabling bindings from C, Rust, Go, Python, and other runtimes.",
      "Cleanly decoupled from architecture prose in shell-architecture.",
    ],
    usageTitle: "Build and test shell-framework",
    usageSnippet: `git clone https://github.com/FreeCLI/shell-framework
cd shell-framework
dub test --compiler=ldc2`,
    repoUrl: "https://github.com/FreeCLI/shell-framework",
    docsUrl: "https://docs.freecli.org/shell-architecture/",
    relatedSpecs: ["extended", "frontier"],
  },
  {
    slug: "open-terminal",
    name: "open-terminal",
    tagline: "Multi-mode FreeCLI terminal host on dew, dui, pty-d, and vt-d.",
    category: "Terminal Host",
    hue: "cyan",
    summary:
      "Native terminal host supporting both standalone and decoupled-index layouts, built to exercise rich host capabilities including FREECLI_UI_PROTOCOL=1 component output and live resize reflow.",
    problem:
      "Terminal emulators expose wildly inconsistent mouse, hyperlink, color, and reflow semantics, forcing CLIs to aim for the lowest common denominator.",
    highlights: [
      "Multi-mode workspace architecture supporting standalone and indexed sessions.",
      "Built on the dew, dui, pty-d, and vt-d D stack.",
      "Target host for FreeCLI Extended (FREECLI_UI_PROTOCOL=1) component blocks and resize reflow.",
      "Clean OSC 8 hyperlinks, TrueColor rendering, and non-destructive scrollback handling.",
    ],
    usageTitle: "Repository & product docs",
    usageSnippet: `git clone https://github.com/FreeCLI/open-terminal
cd open-terminal
# See docs/PRODUCT-MODEL.adoc and docs/READINESS.adoc`,
    repoUrl: "https://github.com/FreeCLI/open-terminal",
    docsUrl: "https://github.com/FreeCLI/open-terminal/blob/main/docs/PRODUCT-MODEL.adoc",
    relatedSpecs: ["extended", "frontier"],
  },
  {
    slug: "about",
    name: "about",
    tagline: "Cross-platform machine and environment orientation in one binary.",
    category: "CLI Utility",
    hue: "amber",
    summary:
      "Gives developers and agents an immediate, concise, consistent snapshot of the current host environment across Windows, macOS, Linux, and FreeBSD without chaining platform-specific commands.",
    problem:
      "Checking OS version, architecture, shell identity, and runtime details still requires remembering different commands and output shapes on every platform.",
    highlights: [
      "Single cross-platform binary for quick machine and shell orientation.",
      "Concise, readable default output designed for both humans and scripts.",
      "Consistent flag syntax following FreeCLI Basic conventions.",
      "Pairs naturally with shell compatibility audits and developer diagnostics.",
    ],
    usageTitle: "Clone & run about",
    usageSnippet: `git clone https://github.com/FreeCLI/about
cd about
dub build --compiler=ldc2
./about`,
    repoUrl: "https://github.com/FreeCLI/about",
    docsUrl: "https://docs.freecli.org/tools/",
    relatedSpecs: ["basic"],
  },
  {
    slug: "info",
    name: "info",
    tagline: "Modern terminal TUI reader for GNU Info manuals.",
    category: "CLI Utility",
    hue: "green",
    summary:
      "Brings GNU Info documentation into a calm, navigable terminal interface with predictable keyboard navigation, clean visual hierarchy, and progressive disclosure.",
    problem:
      "GNU Info manuals contain rich technical documentation, yet the legacy reader's Emacs-era controls and dense layout deter everyday developers.",
    highlights: [
      "Modern, distraction-free terminal UI for browsing existing Info trees.",
      "Predictable navigation bindings and clear section framing.",
      "Works alongside ProHelp's global shell `help` wrapper for PATH documentation.",
      "Built for crisp readability in both light and dark terminal palettes.",
    ],
    usageTitle: "Clone & build info",
    usageSnippet: `git clone https://github.com/FreeCLI/info
cd info
dub build --compiler=ldc2
./info`,
    repoUrl: "https://github.com/FreeCLI/info",
    docsUrl: "https://docs.freecli.org/tools/",
    relatedSpecs: ["basic", "extended"],
  },
  {
    slug: "nu-require",
    name: "nu-require",
    tagline: "Require or relaunch commands cleanly under Nushell.",
    category: "Bridge Library",
    hue: "coral",
    summary:
      "Ensures structured scripts and developer commands run under Nushell, detecting the active shell and relaunching transparently when invoked from a classic shell.",
    problem:
      "Scripts authored for structured shells fail cryptically when executed accidentally inside bash, cmd, or PowerShell.",
    highlights: [
      "Checks whether execution is already running inside Nushell.",
      "Relaunches cleanly under Nushell when available instead of failing mid-script.",
      "Provides clear, actionable diagnostics if Nushell is missing.",
      "Zero mutation to the user's global default shell.",
    ],
    usageTitle: "Inspect nu-require",
    usageSnippet: `git clone https://github.com/FreeCLI/nu-require
cd nu-require
# See repository README for shell entrypoint integration`,
    repoUrl: "https://github.com/FreeCLI/nu-require",
    docsUrl: "https://docs.freecli.org/tools/",
    relatedSpecs: ["basic", "frontier"],
  },
  {
    slug: "nu-emit",
    name: "nu-emit",
    tagline: "Emit structured JSONL rows cleanly from C.",
    category: "Bridge Library",
    hue: "coral",
    summary:
      "A tiny, dependency-light C helper library for outputting well-formed JSONL records from native tools so structured shells can ingest tables directly without fragile text scraping.",
    problem:
      "Native C tools frequently print whitespace-aligned columns that break downstream `grep`/`awk` pipelines whenever a value contains spaces or changes width.",
    highlights: [
      "Clean C API for emitting escaped, well-formed JSONL rows.",
      "Designed for direct ingestion by Nushell (`from json --objects`) and Plush Shell.",
      "Minimal overhead for fast CLI utilities and system tools.",
      "Keeps human formatting separate from machine-readable output channels.",
    ],
    usageTitle: "Inspect nu-emit",
    usageSnippet: `git clone https://github.com/FreeCLI/nu-emit
cd nu-emit
# Integrate header/source into your C CLI target`,
    repoUrl: "https://github.com/FreeCLI/nu-emit",
    docsUrl: "https://docs.freecli.org/tools/",
    relatedSpecs: ["basic", "extended", "frontier"],
  },
  {
    slug: "project-map",
    name: "project-map",
    tagline: "Detect technology stacks and group files by role.",
    category: "Library & CLI",
    hue: "cyan",
    summary:
      "Scans a directory tree to identify languages, frameworks, build manifests, and file roles—shipped as a reusable D library, standalone CLI binary, and Nushell module.",
    problem:
      "Onboarding into an unfamiliar repository—whether as a human or an AI coding agent—wastes time manually piecing together stack layouts and entrypoints.",
    highlights: [
      "Ships simultaneously as a D library, CLI tool, and Nushell module.",
      "Classifies source files, tests, docs, build configs, and packaging assets by role.",
      "Produces structured output ready for pipes, agents, and automation.",
      "Follows FreeCLI Basic command and help conventions.",
    ],
    usageTitle: "Run project-map",
    usageSnippet: `git clone https://github.com/FreeCLI/project-map
cd project-map
dub build --compiler=ldc2
./project-map .`,
    repoUrl: "https://github.com/FreeCLI/project-map",
    docsUrl: "https://docs.freecli.org/tools/",
    relatedSpecs: ["basic", "frontier"],
  },
  {
    slug: "config-lifecycle",
    name: "config-lifecycle",
    tagline: "Deprecation, migration, and lifecycle validation for config keys.",
    category: "Standards Tooling",
    hue: "amber",
    summary:
      "Codifies how CLI configuration keys evolve over time—tracking active keys, hidden time-boxed deprecations, and safe migrations instead of silently breaking user configs.",
    problem:
      "CLIs either accumulate conflicting synonym aliases forever or rename config keys abruptly and break existing user environments without warning.",
    highlights: [
      "Enforces one canonical name per config key with structured deprecation windows.",
      "Supports automated checks for stale or undocumented config keys.",
      "Backs the Config Lifecycle contract included in FreeCLI Basic 1.0.",
      "Helps maintainers ship clean migrations with actionable warnings.",
    ],
    usageTitle: "Explore config-lifecycle",
    usageSnippet: `git clone https://github.com/FreeCLI/config-lifecycle
cd config-lifecycle
# See README.adoc for lifecycle schema and CLI checks`,
    repoUrl: "https://github.com/FreeCLI/config-lifecycle",
    docsUrl: "https://docs.freecli.org/tools/",
    relatedSpecs: ["basic"],
  },
  {
    slug: "terminal-gui-prompts",
    name: "terminal-gui-prompts",
    tagline: "Desktop-promoted prompts for interactive CLI workflows.",
    category: "Interaction Library",
    hue: "violet",
    summary:
      "Explores promoting select interactive prompts (file pickers, structured forms, confirmations) to native desktop dialogs when a GUI session is available, with clean terminal fallback.",
    problem:
      "Complex file selection or multi-field prompts feel cramped in line-oriented terminals, yet unconditionally launching GUI windows breaks SSH and headless runs.",
    highlights: [
      "Detects interactive desktop availability before promoting a prompt.",
      "Falls back gracefully to terminal prompts on SSH, headless CI, or pipes.",
      "Preserves consistent return values and exit codes regardless of surface.",
      "Coordinates terminal UX standards with HCI Nerdz outside-the-shell design work.",
    ],
    usageTitle: "Inspect terminal-gui-prompts",
    usageSnippet: `git clone https://github.com/FreeCLI/terminal-gui-prompts
cd terminal-gui-prompts
# See README.adoc for surface detection and prompt adapters`,
    repoUrl: "https://github.com/FreeCLI/terminal-gui-prompts",
    docsUrl: "https://docs.freecli.org/tools/",
    relatedSpecs: ["extended"],
  },
  {
    slug: "reload",
    name: "reload",
    tagline: "Cross-shell environment and PATH reloader superseding Chocolatey refreshenv.",
    category: "CLI Utility",
    hue: "green",
    summary:
      "Reads Windows Machine, User, and Volatile Registry hives directly via Unicode Win32 APIs (zero wmic) or POSIX /etc/environment, expands REG_EXPAND_SZ references, deduplicates PATH/PATHEXT, and updates live shells via lightweight wrappers or Plush Shell's native built-in.",
    problem:
      "Stale PATH and environment variables break terminals after installs, and Chocolatey refreshenv depends on deprecated/removed wmic.exe while failing inconsistently across PowerShell, Nushell, bash, and cmd.",
    highlights: [
      "Zero wmic dependency: direct RegOpenKeyExW, RegEnumValueW, and ExpandEnvironmentStringsW reads.",
      "Provides both `reload` and `env reload` across PowerShell (wrapper.pwsh.ps1), Nushell, bash/zsh, fish, and cmd.",
      "Non-invasive PowerShell 7 ReadLine interop with uutils coreutils so non-reload `env` calls pass straight through.",
      "Recovers User PATH entries dropped by Windows Explorer's cliff, preserves session vars, redacts secret values in diffs, and ships as DevCentr's `env-reload` Helper.",
    ],
    usageTitle: "Install wrapper & reload",
    usageSnippet: `# Install shell wrapper once (pwsh, nu, bash, zsh, fish, cmd)
reload wrapper install

# Reload current session
reload
env reload

# Preview changes without mutating
reload --diff
reload --json`,
    repoUrl: "https://github.com/FreeCLI/reload",
    docsUrl: "https://docs.freecli.org/tools/reload/",
    relatedSpecs: ["basic"],
  },
];

export function getToolBySlug(slug: string): ToolProduct | undefined {
  return TOOL_PRODUCTS.find((t) => t.slug === slug);
}
