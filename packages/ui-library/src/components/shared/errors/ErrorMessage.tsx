/**
 * Error Message Component
 * 
 * A simple error message display component.
 * Moved from main-app shared errors to ui-library.
 */

import React from 'react';

export interface ErrorMessageProps {
  message?: string;
  error?: Error | string;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * Renders a simple error message
 */
export const ErrorMessage: React.FC<ErrorMessageProps> = ({
  message,
  error,
  className,
  style
}) => {
  const errorMessage = message || (error instanceof Error ? error.message : String(error || 'An error occurred'));

  return (
    <div 
      className={`error-message ${className || ''}`}
      style={{
        color: '#c33',
        fontSize: '14px',
        marginTop: '4px',
        ...style
      }}
    >
      {errorMessage}
    </div>
  );
};

export default ErrorMessage;
