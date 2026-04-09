// ============================================================================
// generateKey.ts — Stable, unique React key generation
// ============================================================================

import type { RawSection } from "../types";

/**
 * Generates a stable, unique React key for a section.
 *
 * Strategy:
 * 1. Uses `section.id` if available, appending the index to handle duplicates
 * 2. Falls back to `type-index` pattern
 *
 * This handles the duplicate-id case in the mock data (e.g. two sections
 * both with id="sec-notice") without key collisions.
 */
export function generateKey(section: RawSection, index: number): string {
  const id = "id" in section ? section.id : undefined;
  const type = "type" in section ? section.type : "unknown";

  if (id) {
    return `${id}-${index}`;
  }

  return `${type}-${index}`;
}
