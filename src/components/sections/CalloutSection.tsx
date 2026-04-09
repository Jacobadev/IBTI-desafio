import type { SectionRendererProps, CalloutSection as CalloutSectionType } from "../../types";

/**
 * Maps icon identifiers to emoji for lightweight icon support.
 * In production, this could be replaced with an icon library.
 */
const ICON_MAP: Record<string, string> = {
  alert: "⚠️",
  info: "ℹ️",
  error: "🚨",
  success: "✅",
  warning: "⚠️",
};

/**
 * Severity-based CSS class mapping.
 */
const SEVERITY_CLASS: Record<string, string> = {
  info: "section-callout--info",
  warning: "section-callout--warning",
  error: "section-callout--error",
};

/**
 * CalloutSection — Renders a notice with severity-based styling.
 *
 * Handles:
 * - Severity variants: info (default), warning, error
 * - Optional icon (mapped to emoji)
 * - Missing severity defaults to "info" (sensible, non-alarming)
 */
export default function CalloutSection({ section }: SectionRendererProps<CalloutSectionType>) {
  if (!section.content) {
    return null;
  }

  const severity = section.severity ?? "info";
  const severityClass = SEVERITY_CLASS[severity] ?? SEVERITY_CLASS.info;
  const icon = section.icon ? ICON_MAP[section.icon] ?? section.icon : ICON_MAP[severity];

  return (
    <div className={`section section-callout ${severityClass}`} role="alert">
      <div className="section-callout__header">
        {icon && <span className="section-callout__icon">{icon}</span>}
        <span className="section-callout__severity">{severity}</span>
      </div>
      <p className="section-callout__content">{section.content}</p>
    </div>
  );
}
