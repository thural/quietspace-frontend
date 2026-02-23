/**
 * Error Component
 * 
 * A reusable error display component.
 * Moved from main-app shared errors to ui-library.
 * Converted to class-based architecture following enterprise patterns.
 */

import React, { PureComponent } from 'react';
import { cx } from '@emotion/css';
import { BaseClassComponent, IBaseComponentState } from '../../base/BaseClassComponent';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Error Component State
 */
interface IErrorComponentState extends IBaseComponentState {
  hasError?: boolean;
  error?: Error | null;
  errorInfo?: any;
}

/**
 * Creates error component styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
const createErrorComponentStyles = (theme: ThemeTokens): string => `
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
 * Enterprise Error Component
 * 
 * Renders an error message with optional retry button.
 * Converted to class-based architecture following enterprise patterns
 * with proper lifecycle management and error handling.
 */
export class ErrorComponent extends BaseClassComponent<ErrorComponentProps, IErrorComponentState> {
  static displayName = 'ErrorComponent';

  static defaultProps: Partial<ErrorComponentProps> = {
    showRetry: true
  };

  /**
   * Get initial state for component
   */
  protected getInitialState(): Partial<IErrorComponentState> {
    return {};
  }

  /**
   * Main render method using BaseClassComponent pattern
   */
  protected renderContent(): React.ReactNode {
    const {
      error,
      message,
      className,
      style,
      onRetry,
      showRetry = true,
      theme
    } = this.props;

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
        className={cx(errorStyles, className || '')}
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
  }
}

export default ErrorComponent;
