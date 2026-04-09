import { Component } from "react";
import type { ErrorInfo, ReactNode } from "react";

interface ErrorBoundaryProps {
  children: ReactNode;
  /** Optional label for identifying which section failed (used in error display). */
  sectionLabel?: string;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

/**
 * ErrorBoundary — Catches rendering errors in child components.
 *
 * Wraps each section so that a single broken renderer doesn't crash the
 * entire ResultView. Displays a graceful error message instead.
 */
export default class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    console.error(
      `[ErrorBoundary] Section "${this.props.sectionLabel ?? "unknown"}" failed:`,
      error,
      errorInfo
    );
  }

  render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div className="section section-error" role="alert">
          <span className="section-error__icon">⚠️</span>
          <span className="section-error__message">
            This section could not be rendered.
          </span>
        </div>
      );
    }

    return this.props.children;
  }
}
