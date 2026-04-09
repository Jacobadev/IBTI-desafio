import type { SectionRendererProps, TextSection as TextSectionType } from "../../types";

/**
 * TextSection — Renders a paragraph of text content.
 *
 * Handles:
 * - Standard `content` field
 * - Legacy `body` field (already normalized by normalizeSection, but we defend here too)
 * - Missing content (renders nothing gracefully)
 */
export default function TextSection({ section }: SectionRendererProps<TextSectionType>) {
  const text = section.content ?? section.body ?? "";

  if (!text) {
    return null;
  }

  return <p className="section section-text">{text}</p>;
}
