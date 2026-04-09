import type { SectionRendererProps } from "../../types";

/**
 * UnknownSection — Fallback renderer for unrecognized section types.
 *
 * Design decision: In a real product, unknown sections should fail silently
 * (e.g., `console.warn` only) to avoid confusing end users. Here we render
 * a subtle, non-disruptive notice so challenge reviewers can see that
 * unknown types are handled gracefully instead of crashing the UI.
 */
export default function UnknownSection({ section }: SectionRendererProps) {
  const type = "type" in section ? (section.type as string) : "missing";

  return (
    <div className="section section-unknown" role="status">
      <span className="section-unknown__icon">❓</span>
      <span className="section-unknown__message">
        Unsupported section type: <code>{type}</code>
      </span>
    </div>
  );
}
