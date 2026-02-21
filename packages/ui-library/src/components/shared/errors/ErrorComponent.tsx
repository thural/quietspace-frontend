/**
 * Error Component
 * 
 * A reusable error display component.
 * Moved from main-app shared errors to ui-library.
 */

import React from 'react';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates error component styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
const createErrorComponentStyles = (theme: ThemeTokens): string => css`
  padding: ${theme.spacing.md};
  background-color: ${theme.colors.semantic.error}20;
  border: 1px solid ${theme.colors.semantic.error}60;
  border-radius: ${theme.radius.sm};
  color: ${theme.colors.semantic.error};
  
  .error-title {
    font-weight: 600;
    margin-bottom: ${theme.spacing.sm};
  }
  
  .error-message {
    margin-bottom: ${theme.spacing.md};
  }
  
  .retry-button {
    padding: ${theme.spacing.sm} ${theme.spacing.md};
    background-color: ${theme.colors.semantic.error};
    color: ${theme.colors.text.inverse};
    border: none;
    border-radius: ${theme.radius.sm};
    cursor: pointer;
    transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
    
    &:hover {
      background-color: ${theme.colors.semantic.error}80;
    }
  }
`;

export interface ErrorComponentProps {
  error?: Error | string;
  message?: string;
  className?: string;
  style?: React.CSSProperties;
  onRetry?: () => void;
  showRetry?: boolean;
  theme?: ThemeTokens;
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
  showRetry = true,
  theme
}) => {
  // Use default theme if no theme provided
  const defaultTheme: ThemeTokens = {
    spacing: { md: '16px', sm: '8px' },
    colors: {
      semantic: { error: '#dc2626', error20: '#fee2e2', error60: '#fca5a5', error80: '#b91c1c' },
      text: { inverse: '#ffffff' }
    },
    radius: { sm: '4px' },
    animation: {
      duration: { fast: '150ms' },
      easing: { ease: 'ease-in-out' }
    }
  } as any;

  const currentTheme = theme || defaultTheme;
  const errorStyles = createErrorComponentStyles(currentTheme);
  const errorMessage = message || (error instanceof Error ? error.message : String(error || 'An unknown error occurred'));

  return (
    <div
      className={`${errorStyles} ${className || ''}`}
      style={style}
    >
      <div className="error-title">
        Error
      </div>
      <div className="error-message">
        {errorMessage}
      </div>
      {showRetry && onRetry && (
        <button className="retry-button" onClick={onRetry}>
          Retry
        </button>
      )}
    </div>
  );
};

export default ErrorComponent;
