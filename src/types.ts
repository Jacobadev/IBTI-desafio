// ============================================================================
// types.ts — Discriminated union type system for structured UI sections
// ============================================================================

/**
 * Base interface shared by all section types.
 * The `type` discriminant enables exhaustive pattern matching and type narrowing.
 */
interface BaseSection {
  id?: string;
  type: string;
}

/**
 * Text section — renders a paragraph of content.
 * Supports legacy `body` field for backward compatibility with older API payloads.
 */
export interface TextSection extends BaseSection {
  type: "text";
  content?: string;
  /** @deprecated Legacy field — use `content` instead. Normalized at runtime. */
  body?: string;
}

/**
 * Structured list item with optional metadata badge.
 */
export interface ListItem {
  text: string;
  meta?: string;
}

/**
 * List section — renders a bullet list.
 * Items can be plain strings or structured `{ text, meta }` objects.
 * Items may be `null` (API contract gap).
 */
export interface ListSection extends BaseSection {
  type: "list";
  items: (string | ListItem)[] | null;
}

/**
 * Highlight section — renders emphasized/important content.
 */
export interface HighlightSection extends BaseSection {
  type: "highlight";
  content: string;
}

/**
 * Callout section — renders a notice with optional severity and icon.
 * Default severity is "info" when omitted.
 */
export interface CalloutSection extends BaseSection {
  type: "callout";
  content: string;
  severity?: "info" | "warning" | "error";
  icon?: string;
}

/**
 * Metric section — renders a key metric with label and value.
 * New feature added as part of this refactor.
 */
export interface MetricSection extends BaseSection {
  type: "metric";
  label: string;
  value: string | number;
}

// ============================================================================
// Union types
// ============================================================================

/** All recognized section types. */
export type KnownSection =
  | TextSection
  | ListSection
  | HighlightSection
  | CalloutSection
  | MetricSection;

/**
 * Raw section from the API — may have an unknown type or missing fields.
 * The `Record<string, unknown>` fallback allows forward compatibility
 * with section types the client doesn't yet understand.
 */
export type RawSection = KnownSection | (BaseSection & Record<string, unknown>);

/**
 * Top-level structured payload from the API.
 * Both `title` and `sections` are optional to handle partial/legacy data.
 */
export interface StructuredPayload {
  title?: string;
  sections?: RawSection[];
}

// ============================================================================
// Renderer type — used by the registry
// ============================================================================

/** Props passed to every section renderer component. */
export interface SectionRendererProps<T = Record<string, unknown>> {
  section: T;
}
