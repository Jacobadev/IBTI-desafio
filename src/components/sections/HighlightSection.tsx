import type { SectionRendererProps, HighlightSection as HighlightSectionType } from "../../types";

/**
 * HighlightSection — Renders emphasized/important content.
 *
 * Styled with a left border accent and background for visual distinction.
 */
export default function HighlightSection({ section }: SectionRendererProps<HighlightSectionType>) {
  if (!section.content) {
    return null;
  }

  return (
    <div className="section section-highlight">
      <p className="section-highlight__content">{section.content}</p>
    </div>
  );
}
