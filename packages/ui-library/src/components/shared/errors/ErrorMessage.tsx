/**
 * Error Message Component
 * 
 * A simple error message display component.
 * Moved from main-app shared errors to ui-library.
 */

import React from 'react';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates error message styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
const createErrorMessageStyles = (theme: ThemeTokens): string => css`
  color: ${theme.colors.semantic.error};
  font-size: ${theme.typography.fontSize.sm};
  margin-top: ${theme.spacing.xs};
`;

export interface ErrorMessageProps {
  message?: string;
  error?: Error | string;
  className?: string;
  style?: React.CSSProperties;
  theme?: ThemeTokens;
}

/**
 * Renders a simple error message
 */
export const ErrorMessage: React.FC<ErrorMessageProps> = ({
  message,
  error,
  className,
  style,
  theme
}) => {
  // Use default theme if no theme provided
  const defaultTheme: ThemeTokens = {
    colors: { semantic: { error: '#dc2626' } },
    typography: { fontSize: { sm: '14px' } },
    spacing: { xs: '4px' }
  } as any;

  const currentTheme = theme || defaultTheme;
  const errorMessageStyles = createErrorMessageStyles(currentTheme);
  const errorMessage = message || (error instanceof Error ? error.message : String(error || 'An error occurred'));

  return (
    <div
      className={`${errorMessageStyles} ${className || ''}`}
      style={style}
    >
      {errorMessage}
    </div>
  );
};

export default ErrorMessage;
