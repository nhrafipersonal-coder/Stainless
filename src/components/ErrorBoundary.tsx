import { Component, ErrorInfo, ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = {
    hasError: false,
    message: '',
  };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error.message || 'Unexpected application error.',
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Application ErrorBoundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-[#F4F4F0] p-6 text-[#0B0B0F]">
          <div className="w-full max-w-md rounded-2xl border-2 border-[#0B0B0F] bg-white p-6 shadow-[6px_6px_0px_#0B0B0F]">
            <div className="inline-block border border-[#0B0B0F] bg-[#FF5D5D] px-2.5 py-0.5 text-xs font-extrabold uppercase">
              Runtime Error
            </div>
            <h1 className="mt-3 font-display text-xl font-extrabold">
              Something went wrong
            </h1>
            <p className="mt-2 break-words font-mono text-xs text-[#3F3F46]">
              {this.state.message}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="gumroad-btn-pink mt-5 rounded-xl px-4 py-2.5 text-xs font-extrabold"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
