/**
 * FormHelp Atom - Help text and descriptions
 *
 * Provides contextual help text and descriptions for form fields
 * with support for different variants and accessibility features.
 *
 * @author QuietSpace UI Library
 * @version 5.0.0 - Atomic Design
 */

import * as React from 'react';
import { PureComponent, ReactNode } from 'react';
import { css, cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../utils/types';
import type { BaseComponentProps } from '../../utils/types';

/**
 * Form help variant types
 */
export type FormHelpVariant = 'default' | 'subtle' | 'info' | 'success' | 'warning';

/**
 * Form help props interface
 */
export interface IFormHelpProps extends Omit<BaseComponentProps, 'ref' | 'onClick'> {
  /** Help text content */
  children: ReactNode;

  /** Help text variant */
  variant?: FormHelpVariant;

  /** Help size variant */
  size?: ComponentSize;

  /** Whether to show help icon */
  showIcon?: boolean;

  /** Custom icon element */
  icon?: ReactNode;

  /** Associated form control ID for ARIA */
  ariaDescribedBy?: string;

  /** Theme tokens */
  theme: ThemeTokens;
}

/**
 * Form Help Component - Pure atom for form help text
 */
class FormHelp extends PureComponent<IFormHelpProps> {
  /**
   * Create form help styles
   */
  private createFormHelpStyles = (): string => {
    const { theme, size = 'md', variant = 'default' } = this.props;

    // Base styles
    let baseColor = theme.colors.text.secondary;

    // Variant-specific colors
    switch (variant) {
      case 'info':
        baseColor = '#3b82f6';
        break;
      case 'success':
        baseColor = '#10b981';
        break;
      case 'warning':
        baseColor = '#f59e0b';
        break;
      case 'subtle':
        baseColor = theme.colors.text.secondary;
        break;
      default:
        baseColor = theme.colors.text.secondary;
        break;
    }

    return css`
      display: flex;
      align-items: flex-start;
      gap: 0.375rem;
      margin-top: 0.25rem;
      font-size: ${theme.typography.fontSize.sm};
      line-height: ${theme.typography.lineHeight.tight};
      color: ${baseColor};
      opacity: 0.8;

      /* Size variations */
      ${size === 'sm' && css`
        font-size: ${theme.typography.fontSize.xs};
        gap: 0.25rem;
        margin-top: 0.125rem;
      `}

      ${size === 'lg' && css`
        font-size: ${theme.typography.fontSize.base};
        gap: 0.5rem;
        margin-top: 0.375rem;
      `}

      ${size === 'xl' && css`
        font-size: ${theme.typography.fontSize.lg};
        gap: 0.625rem;
        margin-top: 0.5rem;
      `}

      /* Variant styles */
      ${variant === 'subtle' && css`
        opacity: 0.6;
        font-style: italic;
      `}

      /* Icon styles */
      .form-help-icon {
        flex-shrink: 0;
        margin-top: 0.125rem;
        opacity: 0.7;
        font-size: 0.875em;

        ${size === 'sm' && css`
          font-size: 0.75em;
        `}

        ${size === 'lg' && css`
          font-size: 1em;
        `}

        ${size === 'xl' && css`
          font-size: 1.125em;
        `}
      }

      /* Hover effects */
      &:hover {
        opacity: 1;
      }
    `;
  };

  /**
   * Render help icon based on variant
   */
  private renderHelpIcon(): ReactNode {
    const { icon, variant = 'default' } = this.props;

    if (icon) {
      return icon;
    }

    // Variant-specific default icons
    switch (variant) {
      case 'info':
        return (
          <svg
            className="form-help-icon"
            fill="currentColor"
            viewBox="0 0 20 20"
            aria-hidden="true"
          >
            <path
              fillRule="evenodd"
              d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
              clipRule="evenodd"
            />
          </svg>
        );

      case 'success':
        return (
          <svg
            className="form-help-icon"
            fill="currentColor"
            viewBox="0 0 20 20"
            aria-hidden="true"
          >
            <path
              fillRule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
              clipRule="evenodd"
            />
          </svg>
        );

      case 'warning':
        return (
          <svg
            className="form-help-icon"
            fill="currentColor"
            viewBox="0 0 20 20"
            aria-hidden="true"
          >
            <path
              fillRule="evenodd"
              d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
              clipRule="evenodd"
            />
          </svg>
        );

      default:
        return (
          <svg
            className="form-help-icon"
            fill="currentColor"
            viewBox="0 0 20 20"
            aria-hidden="true"
          >
            <path
              fillRule="evenodd"
              d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
              clipRule="evenodd"
            />
          </svg>
        );
    }
  }

  public override render(): ReactNode {
    const {
      children,
      showIcon = false,
      ariaDescribedBy,
      className = '',
      testId
    } = this.props;

    if (!children) {
      return null;
    }

    return (
      <div
        id={ariaDescribedBy}
        className={cx('form-help', this.createFormHelpStyles(), className)}
        data-testid={testId}
      >
        {showIcon && this.renderHelpIcon()}
        <span className="form-help-text">
          {children}
        </span>
      </div>
    );
  }
}

export default FormHelp;
