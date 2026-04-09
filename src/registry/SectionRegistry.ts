// ============================================================================
// SectionRegistry.ts — Map-based renderer registry (Open-Closed Principle)
// ============================================================================
// Adding a new section type requires only:
//   1. A new component file
//   2. A single registerSection() call
// No modification to dispatcher logic — the registry handles routing.
// ============================================================================

import type { ComponentType, JSX } from "react";
import type { SectionRendererProps } from "../types";

/** A section renderer is any React component that accepts SectionRendererProps. */
export type SectionRenderer = ComponentType<SectionRendererProps<any>>;

/** Internal map from section type → renderer component. */
const registry = new Map<string, SectionRenderer>();

/**
 * Register a renderer for a given section type.
 * Calling this multiple times for the same type overwrites the previous renderer.
 */
export function registerSection(type: string, component: SectionRenderer): void {
  registry.set(type, component);
}

/**
 * Look up the renderer for a given section type.
 * Returns `undefined` if no renderer is registered for that type.
 */
export function getRenderer(type: string): SectionRenderer | undefined {
  return registry.get(type);
}

/**
 * Get all registered section type names. Useful for debugging/introspection.
 */
export function getRegisteredTypes(): string[] {
  return Array.from(registry.keys());
}

/**
 * Resolve the renderer for a given section type, with fallback to "unknown".
 * This is the primary lookup function used by the dispatcher.
 */
export function resolveRenderer(type: string): ComponentType<SectionRendererProps<any>> {
  const Renderer = getRenderer(type) ?? getRenderer("unknown");

  if (!Renderer) {
    // This should never happen if the registry is initialized properly,
    // but we provide a minimal fallback to avoid crashes.
    return function FallbackRenderer(): JSX.Element {
      return null as unknown as JSX.Element;
    };
  }

  return Renderer;
}
