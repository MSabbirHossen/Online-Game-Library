import { Component } from "react";

export default class ErrorBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error, info) {
    console.error(error, info.componentStack);
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div className="wrap py-20" role="alert">
        <h1 className="display text-3xl">This page didn't load</h1>
        <p className="mt-3 max-w-prose text-muted">
          The connection may have dropped, or GameHub was updated while you had it open. Reloading
          usually fixes it.
        </p>
        <button type="button" className="btn btn-primary mt-6" onClick={() => location.reload()}>
          Reload page
        </button>
      </div>
    );
  }
}
