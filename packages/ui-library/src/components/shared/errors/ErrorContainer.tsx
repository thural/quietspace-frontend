/**
 * Error Container Component
 * 
 * A container component for error handling and display.
 * Moved from main-app shared errors to ui-library.
 */

import React from 'react';
import { ErrorComponent } from './ErrorComponent';

export interface ErrorContainerProps {
  error?: Error | string;
  message?: string;
  className?: string;
  style?: React.CSSProperties;
  onRetry?: () => void;
  showRetry?: boolean;
  children?: React.ReactNode;
}

/**
 * Renders an error container with optional children
 */
export const ErrorContainer: React.FC<ErrorContainerProps> = ({
  error,
  message,
  className,
  style,
  onRetry,
  showRetry = true,
  children
}) => {
  if (error || message) {
    return (
      <ErrorComponent
        error={error}
        message={message}
        className={className}
        style={style}
        onRetry={onRetry}
        showRetry={showRetry}
      />
    );
  }

  return <div className={className} style={style}>{children}</div>;
};

export default ErrorContainer;
