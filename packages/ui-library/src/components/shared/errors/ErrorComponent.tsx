/**
 * Error Component
 * 
 * A reusable error display component.
 * Moved from main-app shared errors to ui-library.
 */

import React from 'react';

export interface ErrorComponentProps {
  error?: Error | string;
  message?: string;
  className?: string;
  style?: React.CSSProperties;
  onRetry?: () => void;
  showRetry?: boolean;
}

/**
 * Renders an error message with optional retry button
 */
export const ErrorComponent: React.FC<ErrorComponentProps> = ({
  error,
  message,
  className,
  style,
  onRetry,
  showRetry = true
}) => {
  const errorMessage = message || (error instanceof Error ? error.message : String(error || 'An unknown error occurred'));

  return (
    <div 
      className={`error-component ${className || ''}`}
      style={{
        padding: '16px',
        backgroundColor: '#fee',
        border: '1px solid #fcc',
        borderRadius: '4px',
        color: '#c33',
        ...style
      }}
    >
      <div style={{ fontWeight: 'bold', marginBottom: '8px' }}>
        Error
      </div>
      <div style={{ marginBottom: '12px' }}>
        {errorMessage}
      </div>
      {showRetry && onRetry && (
        <button
          onClick={onRetry}
          style={{
            padding: '8px 16px',
            backgroundColor: '#c33',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Retry
        </button>
      )}
    </div>
  );
};

export default ErrorComponent;
