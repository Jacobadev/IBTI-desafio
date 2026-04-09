import { useState } from "react";
import ResultView from "./ResultView";
import { data, fixtures } from "./mockData";
import type { StructuredPayload } from "./types";
import "./index.css";

/**
 * All available payloads for the fixture selector.
 */
const PAYLOADS: Record<string, StructuredPayload> = {
  "Default (data)": data as StructuredPayload,
  "Empty Title": fixtures.emptyTitle as StructuredPayload,
  "Missing Sections": fixtures.missingSections as StructuredPayload,
  "Legacy Only": fixtures.minimalLegacy as StructuredPayload,
};

const PAYLOAD_KEYS = Object.keys(PAYLOADS);

/**
 * App — Root component with a fixture selector for easy review.
 *
 * The fixture selector lets reviewers toggle between different payloads
 * to verify error handling and edge cases visually.
 */
export default function App() {
  const [activeKey, setActiveKey] = useState(PAYLOAD_KEYS[0]);
  const activePayload = PAYLOADS[activeKey];

  return (
    <div className="app">
      <header className="app__header">
        <div className="app__header-content">
          <h2 className="app__brand">Structured UI Renderer</h2>
          <p className="app__subtitle">Extensible, type-safe section rendering system</p>
        </div>
      </header>

      <nav className="fixture-selector" aria-label="Payload selector">
        <span className="fixture-selector__label">Payload:</span>
        <div className="fixture-selector__tabs" role="tablist">
          {PAYLOAD_KEYS.map((key) => (
            <button
              key={key}
              role="tab"
              aria-selected={key === activeKey}
              className={`fixture-selector__tab ${key === activeKey ? "fixture-selector__tab--active" : ""}`}
              onClick={() => setActiveKey(key)}
            >
              {key}
            </button>
          ))}
        </div>
      </nav>

      <main className="app__main">
        <ResultView data={activePayload} />
      </main>

      <footer className="app__footer">
        <p>IBTI Code Challenge — Structured UI Renderer Refactoring</p>
      </footer>
    </div>
  );
}
