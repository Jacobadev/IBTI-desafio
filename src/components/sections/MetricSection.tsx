import type { SectionRendererProps, MetricSection as MetricSectionType } from "../../types";

/**
 * MetricSection — Renders a key metric with label and value.
 *
 * New feature added as part of this refactor.
 * Displays value prominently with label as caption in a card layout.
 *
 * Handles:
 * - String and numeric values
 * - Missing label/value (graceful degradation)
 */
export default function MetricSection({ section }: SectionRendererProps<MetricSectionType>) {
  const { label, value } = section;

  if (value === undefined && !label) {
    return null;
  }

  return (
    <div className="section section-metric">
      <span className="section-metric__value">
        {value !== undefined ? String(value) : "—"}
      </span>
      {label && (
        <span className="section-metric__label">{label}</span>
      )}
    </div>
  );
}
