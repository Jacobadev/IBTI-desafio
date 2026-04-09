// ============================================================================
// ResultView.tsx — Refactored main view component
// ============================================================================
// Before: Single "god component" with if/else chain, `any` types, no error handling.
// After:  Typed props, registry-based dispatch, graceful degradation.
// ============================================================================

import type { StructuredPayload, RawSection } from "./types";
import { generateKey } from "./utils/generateKey";
import SectionDispatcher from "./components/SectionDispatcher";

// Initialize the registry (side-effect import — registers all section renderers)
import "./registry";

interface ResultViewProps {
  data: StructuredPayload;
}

/**
 * ResultView — Top-level component for rendering a structured payload.
 *
 * Responsibilities:
 * - Renders the payload title (with fallback for missing/empty titles)
 * - Iterates over sections and delegates rendering to the SectionDispatcher
 * - Handles missing `sections` array gracefully
 */
export default function ResultView({ data }: ResultViewProps) {
  const title = data.title?.trim();
  const sections = data.sections ?? [];

  return (
    <article className="result-view">
      {title ? (
        <h1 className="result-view__title">{title}</h1>
      ) : (
        <div className="result-view__no-title" aria-hidden="true" />
      )}

      {sections.length === 0 ? (
        <div className="result-view__empty">
          <p className="result-view__empty-message">No sections to display.</p>
        </div>
      ) : (
        <div className="result-view__sections">
          {sections.map((section, index) => {
            const key = generateKey(section as RawSection, index);
            return (
              <SectionDispatcher
                key={key}
                section={section as RawSection}
                sectionKey={key}
              />
            );
          })}
        </div>
      )}
    </article>
  );
}
