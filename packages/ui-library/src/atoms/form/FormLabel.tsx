/**
 * FormLabel Atom - Accessible form labels with validation indicators
 *
 * Provides accessible form labels with support for required field indicators,
 * validation states, and proper ARIA attributes for screen readers.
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
 * Form label variant types
 */
export type FormLabelVariant = 'default' | 'bold' | 'subtle';

/**
 * Form label props interface
 */
export interface IFormLabelProps extends Omit<BaseComponentProps, 'ref' | 'onClick'> {
  /** Label text content */
  children: ReactNode;

  /** Associated form control ID */
  htmlFor: string;

  /** Whether the field is required */
  required?: boolean;

  /** Whether the field has an error */
  error?: boolean;

  /** Whether the field is disabled */
  disabled?: boolean;

  /** Label size variant */
  size?: ComponentSize;

  /** Label visual variant */
  variant?: FormLabelVariant;

  /** Theme tokens */
  theme: ThemeTokens;
}

/**
 * Form Label Component - Pure atom for accessible form labels
 */
class FormLabel extends PureComponent<IFormLabelProps> {
  /**
   * Create form label styles
   */
  private createFormLabelStyles = (): string => {
    const { theme, size = 'md', variant = 'default', error, disabled } = this.props;

    return css`
      display: block;
      font-weight: ${variant === 'bold' ? 600 : variant === 'subtle' ? 400 : 500};
      color: ${disabled ? theme.colors.text.secondary : error ? '#ef4444' : theme.colors.text};
      margin-bottom: 0.25rem;
      transition: color 0.2s ease-in-out;
      cursor: ${disabled ? 'not-allowed' : 'default'};

      ${this.props.required && css`
        &::after {
          content: ' *';
          color: #ef4444;
          font-weight: 600;
        }
      `}

      /* Size variations */
      ${size === 'sm' && css`
        font-size: ${theme.typography.fontSize.xs};
        line-height: ${theme.typography.lineHeight.tight};
      `}

      ${size === 'md' && css`
        font-size: ${theme.typography.fontSize.xs};
        line-height: ${theme.typography.lineHeight.tight};
      `}

      ${size === 'lg' && css`
        font-size: ${theme.typography.fontSize.sm};
        line-height: ${theme.typography.lineHeight.normal};
      `}

      ${size === 'xl' && css`
        font-size: ${theme.typography.fontSize.base};
        line-height: ${theme.typography.lineHeight.relaxed};
      `}

      /* Variant styles */
      ${variant === 'subtle' && css`
        color: ${theme.colors.text.secondary};
        font-weight: 400;
      `}

      /* Hover states for non-disabled labels */
      ${!disabled && css`
        &:hover {
          color: ${error ? '#dc2626' : theme.colors.text};
        }
      `}
    `;
  };

  public override render(): ReactNode {
    const {
      children,
      htmlFor,
      className = '',
      testId
    } = this.props;

    return (
      <label
        htmlFor={htmlFor}
        className={cx('form-label', this.createFormLabelStyles(), className)}
        data-testid={testId}
      >
        {children}
      </label>
    );
  }
}

export default FormLabel;
