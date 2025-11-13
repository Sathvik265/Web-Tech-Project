import React from "react";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, info: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    // log to console — this helps surface errors that otherwise crash the app
    console.error("Uncaught error in React render:", error, info);
    this.setState({ info });
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: 24 }}>
          <h2>Something went wrong</h2>
          <p style={{ color: "#9ca3af" }}>
            The application encountered an error during rendering. Details are
            shown below — please copy them and paste into the dev console or the
            issue report.
          </p>
          <details style={{ whiteSpace: "pre-wrap", marginTop: 12 }}>
            <summary style={{ cursor: "pointer" }}>Show error</summary>
            <div>
              <strong>Error:</strong>
              <pre>{String(this.state.error)}</pre>
              {this.state.info && (
                <>
                  <strong>Component stack:</strong>
                  <pre>{this.state.info.componentStack}</pre>
                </>
              )}
            </div>
          </details>
        </div>
      );
    }
    return this.props.children;
  }
}

export default ErrorBoundary;
