import {
  FREECLI_SPECS,
  canonicalSpecId,
  type SpecDefinition,
  type TargetShellRow,
} from "./specs";

export { FREECLI_SPECS, canonicalSpecId, type SpecDefinition, type TargetShellRow };

export const FREECLI_CERTIFICATION_MARK =
  "\x1b[38;2;156;163;175m{\x1b[38;2;142;202;230mF\x1b[38;2;205;180;219mr\x1b[38;2;149;213;178me\x1b[38;2;244;162;97me\x1b[38;2;231;111;81mC\x1b[38;2;233;236;239mL\x1b[38;2;72;202;228mI\x1b[38;2;156;163;175m}\x1b[0m Certified";

export interface ConformanceCheckItem {
  id: string;
  spec: SpecDefinition["id"];
  label: string;
  passed: boolean;
  detail: string;
}

export interface SpecConformanceResult {
  spec: SpecDefinition["id"];
  title: string;
  shortCode: string;
  version: string;
  profile: string;
  passed: boolean;
  checks: ConformanceCheckItem[];
  derivedShells: TargetShellRow[];
}

export interface ConformanceInput {
  helpText?: string;
  helpJson?: string;
  claimedSpecs?: string[];
  uiProtocolSample?: string;
}

export interface ConformanceReport {
  overallPassed: boolean;
  highestTier: "none" | "basic" | "extended" | "frontier";
  badgeLabel: string;
  summary: string;
  specs: SpecConformanceResult[];
  checks: ConformanceCheckItem[];
}

export function validateConformance(input: ConformanceInput): ConformanceReport {
  const helpText = (input.helpText ?? "").trim();
  const helpJsonRaw = (input.helpJson ?? "").trim();
  const uiSample = (input.uiProtocolSample ?? "").trim();

  let parsedJson: Record<string, unknown> | null = null;
  if (helpJsonRaw) {
    try {
      const candidate = JSON.parse(helpJsonRaw);
      if (candidate && typeof candidate === "object") {
        parsedJson = candidate as Record<string, unknown>;
      }
    } catch {
      parsedJson = null;
    }
  }

  const hasHelpContent = helpText.length > 0 || parsedJson !== null;
  const hasUsageOrTopics =
    /usage:|commands:|topics:/i.test(helpText) ||
    Boolean(parsedJson && (Array.isArray(parsedJson.topics) || Array.isArray(parsedJson.sections)));
  const hasNoLegacyTripleDash = !/---[a-z]/i.test(helpText);
  const hasNoBareQuestionTrigger = !/(^|\s)\?i(\s|$)|(?:^|\s)-\?(\s|$)/.test(helpText);
  const hasLongFlagSyntax =
    /--[a-z][a-z0-9-]*/i.test(helpText) || Boolean(parsedJson && parsedJson.name);

  const basicChecks: ConformanceCheckItem[] = [
    {
      id: "CH-1",
      spec: "basic",
      label: "Provides structured help output",
      passed: hasHelpContent,
      detail: hasHelpContent
        ? "Detected --help text or --help/json payload."
        : "Paste --help output or a --help/json document.",
    },
    {
      id: "CH-2",
      spec: "basic",
      label: "Includes Usage, Commands, or Topics",
      passed: hasUsageOrTopics,
      detail: hasUsageOrTopics
        ? "Found Usage/Commands/Topics structure."
        : "Add a Usage: or Topics:/Commands: section.",
    },
    {
      id: "NS-15-long",
      spec: "basic",
      label: "Uses GNU-based --long option syntax",
      passed: hasLongFlagSyntax,
      detail: hasLongFlagSyntax
        ? "Found compliant --long flag spelling or schema name."
        : "Use --long / -x flags per NS-15.",
    },
    {
      id: "NS-15-dash",
      spec: "basic",
      label: "No banned triple-dash options (---x)",
      passed: hasNoLegacyTripleDash,
      detail: hasNoLegacyTripleDash
        ? "No triple-dash flags detected."
        : "Remove ---x flags; three or more dashes are a usage error (CD-8).",
    },
    {
      id: "CH-27-q",
      spec: "basic",
      label: "No retired ?i / -? help triggers",
      passed: hasNoBareQuestionTrigger,
      detail: hasNoBareQuestionTrigger
        ? "No retired ?i or -? triggers detected."
        : "Replace ?i / -? with --help/interact or help/interact (CH-27).",
    },
  ];
  const basicPassed = basicChecks.every((c) => c.passed);

  let hasUiProtocolV1 = false;
  if (uiSample) {
    hasUiProtocolV1 = uiSample
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean)
      .some((line) => {
        try {
          const obj = JSON.parse(line) as Record<string, unknown>;
          return obj.v === 1 && typeof (obj.type ?? obj.op) === "string";
        } catch {
          return false;
        }
      });
  }
  const claimsExtended = Boolean(
    parsedJson &&
      Array.isArray(parsedJson.specs) &&
      (parsedJson.specs as Array<Record<string, unknown>>).some(
        (s) => canonicalSpecId(String(s.name ?? "")) === "extended",
      ),
  );
  const jsonMentionsUiProto = /FREECLI_UI_PROTOCOL/i.test(helpText) || claimsExtended;
  const extendedChecks: ConformanceCheckItem[] = [
    {
      id: "EXT-BASE",
      spec: "extended",
      label: "Satisfies FreeCLI Basic 1.0.0 prerequisite",
      passed: basicPassed,
      detail: basicPassed
        ? "Basic 1.0.0 passed."
        : "Extended 1.0.0 is a strict superset of Basic 1.0.0.",
    },
    {
      id: "EXT-UI",
      spec: "extended",
      label: "Declares or emits FREECLI_UI_PROTOCOL=1",
      passed: hasUiProtocolV1 || jsonMentionsUiProto,
      detail: hasUiProtocolV1
        ? "Validated JSONL v: 1 component block."
        : jsonMentionsUiProto
          ? "Declares Extended / FREECLI_UI_PROTOCOL support."
          : "Provide a JSONL v: 1 sample or declare extended in --help/json.",
    },
  ];
  const extendedPassed = extendedChecks.every((c) => c.passed);

  const hasValidHelpJson =
    parsedJson !== null &&
    typeof parsedJson.name === "string" &&
    Array.isArray(parsedJson.specs);
  const hasEnvAudit = Boolean(
    parsedJson && parsedJson.environment && typeof parsedJson.environment === "object",
  );
  const frontierChecks: ConformanceCheckItem[] = [
    {
      id: "FRT-BASE",
      spec: "frontier",
      label: "Satisfies FreeCLI Extended 1.0.0 prerequisite",
      passed: extendedPassed,
      detail: extendedPassed
        ? "Extended 1.0.0 passed."
        : "Frontier 0.1.0 is a strict superset of Extended 1.0.0.",
    },
    {
      id: "FRT-SCHEMA",
      spec: "frontier",
      label: "Exports --help/json with declared specs array",
      passed: hasValidHelpJson,
      detail: hasValidHelpJson
        ? "Detected --help/json with name and specs[]."
        : "Include --help/json output containing name and specs[].",
    },
    {
      id: "FRT-ENV",
      spec: "frontier",
      label: "Includes dynamic environment compatibility report",
      passed: hasEnvAudit,
      detail: hasEnvAudit
        ? "Detected environment.{shell,terminal,status} audit."
        : "Upgrade to prohelp 0.9.0+ to emit environment audit in --help/json.",
    },
  ];
  const frontierPassed = frontierChecks.every((c) => c.passed);

  const allChecks = [...basicChecks, ...extendedChecks, ...frontierChecks];
  const specs: SpecConformanceResult[] = [
    {
      spec: "basic",
      title: FREECLI_SPECS.basic.title,
      shortCode: FREECLI_SPECS.basic.shortCode,
      version: FREECLI_SPECS.basic.version,
      profile: FREECLI_SPECS.basic.profile,
      passed: basicPassed,
      checks: basicChecks,
      derivedShells: FREECLI_SPECS.basic.targetShells,
    },
    {
      spec: "extended",
      title: FREECLI_SPECS.extended.title,
      shortCode: FREECLI_SPECS.extended.shortCode,
      version: FREECLI_SPECS.extended.version,
      profile: FREECLI_SPECS.extended.profile,
      passed: extendedPassed,
      checks: extendedChecks,
      derivedShells: FREECLI_SPECS.extended.targetShells,
    },
    {
      spec: "frontier",
      title: FREECLI_SPECS.frontier.title,
      shortCode: FREECLI_SPECS.frontier.shortCode,
      version: FREECLI_SPECS.frontier.version,
      profile: FREECLI_SPECS.frontier.profile,
      passed: frontierPassed,
      checks: frontierChecks,
      derivedShells: FREECLI_SPECS.frontier.targetShells,
    },
  ];

  const highestTier = frontierPassed
    ? "frontier"
    : extendedPassed
      ? "extended"
      : basicPassed
        ? "basic"
        : "none";

  const badgeLabel =
    highestTier === "frontier"
      ? "FreeCLI Frontier 0.1"
      : highestTier === "extended"
        ? "FreeCLI Extended 1.0"
        : highestTier === "basic"
          ? "FreeCLI Basic 1.0"
          : "Unverified";

  const summary =
    highestTier === "none"
      ? "Does not yet meet FreeCLI Basic 1.0.0."
      : `Passes ${badgeLabel} (${basicChecks.filter((c) => c.passed).length}/${basicChecks.length} Basic checks).`;

  return {
    overallPassed: basicPassed,
    highestTier,
    badgeLabel,
    summary,
    specs,
    checks: allChecks,
  };
}

export function validateHelpOutput(output: string) {
  const report = validateConformance({ helpText: output });
  return {
    success: report.overallPassed,
    message: report.overallPassed
      ? `${FREECLI_CERTIFICATION_MARK} ${report.badgeLabel} - Validation Passed`
      : `Validation Failed: ${report.checks
          .filter((c) => c.spec === "basic" && !c.passed)
          .map((c) => `${c.id} (${c.detail})`)
          .join("; ")}`,
    report,
  };
}
