/**
 * Error Message Component
 * 
 * A simple error message display component.
 * Moved from main-app shared errors to ui-library.
 * Converted to class-based architecture following enterprise patterns.
 */

import React, { PureComponent } from 'react';
import { cx } from '@emotion/css';
import { BaseClassComponent, IBaseComponentState } from '../../base/BaseClassComponent';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Error Message Component State
 */
interface IErrorMessageComponentState extends IBaseComponentState {
  hasError?: boolean;
  error?: Error | null;
  errorInfo?: any;
}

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
 * Enterprise ErrorMessage Component
 * 
 * Renders an error message with enterprise-grade architecture.
 * Converted to class-based architecture following enterprise patterns
 * with proper lifecycle management and error handling.
 */
export class ErrorMessage extends BaseClassComponent<ErrorMessageProps, IErrorMessageComponentState> {
  static displayName = 'ErrorMessage';

  /**
   * Get initial state for component
   */
  protected getInitialState(): Partial<IErrorMessageComponentState> {
    return {};
  }

  /**
   * Main render method using BaseClassComponent pattern
   */
  protected renderContent(): React.ReactNode {
    const {
      message,
      error,
      className,
      style,
      theme
    } = this.props;

    // Use default theme if no theme provided
    const defaultTheme: ThemeTokens = {
      colors: {
        semantic: { error: '#dc2626' }
      },
      typography: {
        fontSize: { sm: '14px' }
      },
      spacing: {
        xs: '4px'
      }
    } as any;

    const currentTheme = theme || defaultTheme;
    const errorMessageStyles = createErrorMessageStyles(currentTheme);
    const errorMessage = message || (error instanceof Error ? error.message : String(error || 'An error occurred'));

    return (
      <div
        className={cx(errorMessageStyles, className || '')}
        style={style}
      >
        {errorMessage}
      </div>
    );
  }
}

export default ErrorMessage;
