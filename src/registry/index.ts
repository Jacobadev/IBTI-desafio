// ============================================================================
// registry/index.ts — Barrel that registers all section renderers
// ============================================================================
// To add a new section type:
//   1. Create a component in components/sections/
//   2. Import it here
//   3. Call registerSection() with the type name
// That's it — zero changes to dispatcher or any other file.
// ============================================================================

import { registerSection } from "./SectionRegistry";

import TextSection from "../components/sections/TextSection";
import ListSection from "../components/sections/ListSection";
import HighlightSection from "../components/sections/HighlightSection";
import CalloutSection from "../components/sections/CalloutSection";
import MetricSection from "../components/sections/MetricSection";
import UnknownSection from "../components/sections/UnknownSection";

// Register all known section types
registerSection("text", TextSection);
registerSection("list", ListSection);
registerSection("highlight", HighlightSection);
registerSection("callout", CalloutSection);
registerSection("metric", MetricSection);

// Register the fallback renderer for unknown/missing types
registerSection("unknown", UnknownSection);
