'use client';

import { Component, ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error?: Error;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('ErrorBoundary caught:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback || (
        <div className="p-6 text-center bg-red-50 rounded-xl">
          <h2 className="text-red-700 font-semibold">حدث خطأ في هذا القسم</h2>
          <p className="text-red-500 text-sm mt-1">{this.state.error?.message}</p>
          <button onClick={() => window.location.reload()} className="mt-3 px-4 py-1 bg-red-600 text-white rounded-full text-sm">إعادة تحميل</button>
        </div>
      );
    }
    return this.props.children;
  }
}
