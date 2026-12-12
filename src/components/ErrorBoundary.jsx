import React from 'react';

export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('LanAI ErrorBoundary caught an error:', error, errorInfo);
  }

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-boundary-screen">
          <div className="error-boundary-icon">🏪⚠️</div>
          <h1 className="error-boundary-title">Something went wrong</h1>
          <p className="error-boundary-msg">
            LanAI encountered an unexpected issue, but all your shop data is safely preserved in storage.
          </p>
          <button className="btn-large btn-primary" onClick={this.handleReload}>
            🔄 Reload LanAI
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
