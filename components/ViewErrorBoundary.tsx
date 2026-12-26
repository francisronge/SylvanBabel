import React, { Component, createContext, useContext } from 'react';
import { describeViewError, rethrowViewError } from './viewErrorHandling.ts';
import { ViewLoadError } from './lazyView.ts';
import { BrokenView } from './workspace/FailureScreen';

type ViewErrorBoundaryProps = {
  children: React.ReactNode;
  resetKey?: unknown;
  title?: string;
  message?: string;
  retryLabel?: string;
  className?: string;
};

type ViewErrorBoundaryState = {
  failed: boolean;
  error: unknown;
  resetKey: unknown;
};

const ViewErrorContext = createContext<(error: unknown) => void>(rethrowViewError);

/** Use only at an owned asynchronous callback; errors without a boundary still throw. */
export const useViewErrorHandler = () => useContext(ViewErrorContext);

export const ViewFailure: React.FC<{
  error: unknown;
  onRetry: () => void;
  title?: string;
  message?: string;
  retryLabel?: string;
  className?: string;
}> = ({
  error, onRetry, title = 'Babel couldn’t show this tree.', message = 'Your analysis is safe. Try showing it again.',
  retryLabel = 'Try again', className
}) => (
  <BrokenView title={title} message={message} actionLabel={retryLabel} onAction={onRetry} className={className}>
    <details className="text-[13px] text-emerald-100/50">
      <summary className="cursor-pointer list-none">Error details</summary>
      <pre className="mt-3 whitespace-pre-wrap break-words text-left">{describeViewError(error)}</pre>
    </details>
  </BrokenView>
);

/** Keep this below analysis ownership so retry remounts the view, never the parse. */
class ViewErrorBoundary extends Component<ViewErrorBoundaryProps, ViewErrorBoundaryState> {
  state: ViewErrorBoundaryState;

  constructor(props: ViewErrorBoundaryProps) {
    super(props);
    this.state = { failed: false, error: null, resetKey: props.resetKey };
  }

  static getDerivedStateFromProps(props: ViewErrorBoundaryProps, state: ViewErrorBoundaryState) {
    return Object.is(props.resetKey, state.resetKey)
      ? null
      : { failed: false, error: null, resetKey: props.resetKey };
  }

  static getDerivedStateFromError(error: unknown) {
    return { failed: true, error };
  }

  componentDidCatch(error: unknown, info: React.ErrorInfo) {
    console.error('Babel view failed:', error, info.componentStack);
  }

  reportError = (error: unknown) => {
    console.error('Babel view callback failed:', error);
    this.setState({ failed: true, error });
  };

  retry = () => this.setState({ failed: false, error: null });

  render() {
    if (this.state.error instanceof ViewLoadError) return <ViewFailure error={this.state.error} onRetry={() => location.reload()}
      title="Part of Babel did not load." message="Your saved trees are unchanged. Check your connection, then reload the page."
      retryLabel="Reload page" className={this.props.className} />;
    if (this.state.failed) return <ViewFailure error={this.state.error} onRetry={this.retry}
      title={this.props.title} message={this.props.message} retryLabel={this.props.retryLabel} className={this.props.className} />;
    return <ViewErrorContext.Provider value={this.reportError}>{this.props.children}</ViewErrorContext.Provider>;
  }
}

export default ViewErrorBoundary;
