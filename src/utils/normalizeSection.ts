// ============================================================================
// normalizeSection.ts — Preprocessing layer for raw API data
// ============================================================================

import type { RawSection } from "../types";

/**
 * Normalizes a raw section from the API:
 * - Ensures `type` is always present (defaults to "unknown" if missing)
 * - Normalizes legacy `body` → `content` for text sections
 *
 * This keeps normalization concerns separate from rendering logic.
 */
export function normalizeSection(raw: Record<string, unknown>): RawSection {
  const section = { ...raw };

  // Ensure type is always present
  if (!section.type || typeof section.type !== "string") {
    section.type = "unknown";
  }

  // Normalize legacy "body" → "content" for text sections
  if (section.type === "text" && !section.content && section.body) {
    section.content = section.body;
  }

  return section as RawSection;
}
