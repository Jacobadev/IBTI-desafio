import type { RawSection } from "../types";
import { resolveRenderer } from "../registry/SectionRegistry";
import { normalizeSection } from "../utils/normalizeSection";
import ErrorBoundary from "./ErrorBoundary";

interface SectionDispatcherProps {
  section: RawSection;
  sectionKey: string;
}

/**
 * SectionDispatcher — Single responsibility: look up renderer and render.
 *
 * 1. Normalizes the raw section (legacy fields, missing type)
 * 2. Resolves the appropriate renderer from the registry
 * 3. Wraps in ErrorBoundary for fault isolation
 */
export default function SectionDispatcher({ section, sectionKey }: SectionDispatcherProps) {
  const normalized = normalizeSection(section as Record<string, unknown>);
  const type = ("type" in normalized ? normalized.type : "unknown") as string;
  const Renderer = resolveRenderer(type);

  return (
    <ErrorBoundary sectionLabel={`${type} (${sectionKey})`}>
      <Renderer section={normalized} />
    </ErrorBoundary>
  );
}
