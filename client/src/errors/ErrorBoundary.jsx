import React from 'react';
import { Button } from '@/components/ui/button';

export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("ErrorBoundary caught an uncaught rendering error:", error, errorInfo);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null });
    window.location.href = '/';
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6 text-white text-center font-sans">
          <div className="max-w-md w-full bg-slate-900 border border-slate-800 rounded-3xl p-8 space-y-6 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
            <div className="w-16 h-16 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-500 flex items-center justify-center text-3xl mx-auto animate-pulse">
              ⚠️
            </div>
            
            <div className="space-y-2">
              <h2 className="text-2xl font-black uppercase tracking-tight">System Exception</h2>
              <p className="text-sm text-slate-400 font-medium leading-relaxed">
                An unexpected runtime error has halted the client environment. The issue has been automatically logged.
              </p>
            </div>

            {this.state.error && (
              <pre className="bg-slate-950 p-4 rounded-xl text-left text-xs font-mono text-rose-400 overflow-x-auto border border-white/5 max-h-40 whitespace-pre-wrap break-all">
                {this.state.error.toString()}
              </pre>
            )}

            <div className="pt-2">
              <Button 
                onClick={this.handleReset}
                className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground font-black text-xs uppercase tracking-widest rounded-xl transition-all shadow-lg shadow-primary/20"
              >
                Restore Session
              </Button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
