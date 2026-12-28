export interface TargetShellRow {
  target: string;
  status: "Supported" | "Caveat" | "Experimental";
  notes: string;
}

export interface SpecDefinition {
  id: "basic" | "extended" | "frontier" | "shims" | "service";
  title: string;
  shortCode: string;
  version: string;
  profile: string;
  extends?: string;
  buildMeta: string;
  summary: string;
  targetShells: TargetShellRow[];
}

export const FREECLI_SPECS: Record<SpecDefinition["id"], SpecDefinition> = {
  basic: {
    id: "basic",
    title: "FreeCLI Basic",
    shortCode: "FC-B",
    version: "1.0.0",
    profile: "universal",
    buildMeta: "+fcli-basic.1.0",
    summary:
      "Cross-shell portable CLI baseline (legacy name: SOS). Covers NS-15, CD-*, CH-*, CO-*, TE-*, and Config Lifecycle.",
    targetShells: [
      { target: "bash 5.x", status: "Supported", notes: "POSIX pipes & argv" },
      { target: "zsh 5.9+", status: "Supported", notes: "POSIX pipes & argv" },
      { target: "pwsh 7.x", status: "Supported", notes: "UTF-8 no-BOM defaults" },
      {
        target: "PowerShell 5.1",
        status: "Caveat",
        notes: "UTF-8/ANSI redirection hazard (TE-1, TE-2)",
      },
      { target: "cmd", status: "Supported", notes: "Flat argv; use --help/interact" },
      { target: "fish 3+", status: "Supported", notes: "POSIX pipes & argv" },
      { target: "nu 0.100+", status: "Supported", notes: "Structured/plain fallback" },
      { target: "plush 0.5+", status: "Supported", notes: "Cross-shell lowering" },
    ],
  },
  extended: {
    id: "extended",
    title: "FreeCLI Extended",
    shortCode: "FC-E",
    version: "1.0.0",
    profile: "universal",
    extends: "basic 1.0.0",
    buildMeta: "+fcli-ext.1.0",
    summary:
      "Strict superset of Basic adding capability-negotiated rich host protocols (FREECLI_UI_PROTOCOL=1, resize reflow, OSC 8, TrueColor).",
    targetShells: [
      { target: "Windows Terminal", status: "Supported", notes: "OSC 8 hyperlinks & TrueColor" },
      {
        target: "iTerm2 / kitty / WezTerm",
        status: "Supported",
        notes: "OSC 8 hyperlinks & TrueColor",
      },
      {
        target: "VTE / VS Code terminal",
        status: "Supported",
        notes: "OSC 8 hyperlinks & TrueColor",
      },
      {
        target: "plush 0.5+ / open-terminal",
        status: "Supported",
        notes: "FREECLI_UI_PROTOCOL=1 Component Output & resize reflow",
      },
    ],
  },
  frontier: {
    id: "frontier",
    title: "FreeCLI Frontier",
    shortCode: "FC-F",
    version: "0.1.0",
    profile: "universal",
    extends: "extended 1.0.0",
    buildMeta: "+fcli-frontier.0.1",
    summary:
      "Strict superset of Extended for schema-first CLI tools and Plush Shell native syntax (typed AST, IL-* input language, lowering to Basic).",
    targetShells: [
      {
        target: "plush 0.5+ frontier mode",
        status: "Supported",
        notes: "Typed AST, IL-* input language, schema hints",
      },
      {
        target: "Schema-first --help/json tools",
        status: "Supported",
        notes: "Structured introspection & lowering to Basic",
      },
    ],
  },
  shims: {
    id: "shims",
    title: "FreeCLI Shims",
    shortCode: "FC-S",
    version: "1.0.0",
    profile: "universal",
    buildMeta: "+fcli-shims.1.0",
    summary: "Optional add-on track for canonical ~/.local/bin shim dispatch (SH-1..SH-17).",
    targetShells: [
      {
        target: "~/.local/bin native dispatch",
        status: "Supported",
        notes: "SH-1..SH-17 signed stub & KDL manifest",
      },
    ],
  },
  service: {
    id: "service",
    title: "FreeCLI Service",
    shortCode: "FC-V",
    version: "1.0.0",
    profile: "universal",
    buildMeta: "+fcli-svc.1.0",
    summary: "Optional add-on track for multi-instance service management (SM-1..SM-15).",
    targetShells: [
      {
        target: "Multi-instance manager",
        status: "Supported",
        notes: "SM-1..SM-15 lifecycle & status contract",
      },
    ],
  },
};

export function canonicalSpecId(name: string): SpecDefinition["id"] | null {
  const n = name.trim().toLowerCase();
  if (n === "sos" || n === "basic") return "basic";
  if (n === "extended" || n === "ext") return "extended";
  if (n === "frontier") return "frontier";
  if (n === "shims") return "shims";
  if (n === "service" || n === "svc") return "service";
  return null;
}
