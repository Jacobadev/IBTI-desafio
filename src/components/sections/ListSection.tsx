import type { SectionRendererProps, ListSection as ListSectionType, ListItem } from "../../types";

/**
 * Type guard to distinguish structured items from plain strings.
 */
function isStructuredItem(item: string | ListItem): item is ListItem {
  return typeof item === "object" && item !== null && "text" in item;
}

/**
 * ListSection — Renders a bullet list with support for mixed item types.
 *
 * Handles:
 * - Plain string items
 * - Structured `{ text, meta }` items (meta rendered as a badge)
 * - `null` items array (renders empty state)
 * - Empty items array
 */
export default function ListSection({ section }: SectionRendererProps<ListSectionType>) {
  if (!section.items || section.items.length === 0) {
    return (
      <div className="section section-list section-list--empty">
        <p className="section-list__empty-message">No items available.</p>
      </div>
    );
  }

  return (
    <ul className="section section-list">
      {section.items.map((item, idx) => {
        if (isStructuredItem(item)) {
          return (
            <li key={idx} className="section-list__item section-list__item--structured">
              <span className="section-list__text">{item.text}</span>
              {item.meta && (
                <span className="section-list__meta">{item.meta}</span>
              )}
            </li>
          );
        }

        return (
          <li key={idx} className="section-list__item">
            {item}
          </li>
        );
      })}
    </ul>
  );
}
