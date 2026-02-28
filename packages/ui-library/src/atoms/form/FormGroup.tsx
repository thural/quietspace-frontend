/**
 * FormGroup Atom - Field grouping with spacing and layout
 *
 * Groups related form fields with consistent spacing and layout,
 * providing visual hierarchy and organization for form sections.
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
 * Form group layout types
 */
export type FormGroupLayout = 'vertical' | 'horizontal' | 'grid';

/**
 * Form group spacing types
 */
export type FormGroupSpacing = 'tight' | 'normal' | 'loose';

/**
 * Form group props interface
 */
export interface IFormGroupProps extends Omit<BaseComponentProps, 'ref' | 'onClick'> {
  /** Group content */
  children: ReactNode;

  /** Layout direction */
  layout?: FormGroupLayout;

  /** Spacing between elements */
  spacing?: FormGroupSpacing;

  /** Group size variant */
  size?: ComponentSize;

  /** Whether group is disabled */
  disabled?: boolean;

  /** Grid columns for grid layout (only applies to grid layout) */
  columns?: number;

  /** Theme tokens */
  theme: ThemeTokens;
}

/**
 * Form Group Component - Pure atom for form field grouping
 */
class FormGroup extends PureComponent<IFormGroupProps> {
  /**
   * Create form group styles
   */
  private createFormGroupStyles = (): string => {
    const {
      theme,
      layout = 'vertical',
      spacing = 'normal',
      size = 'md',
      disabled,
      columns = 2
    } = this.props;

    // Base styles
    let baseStyles = css`
      display: flex;
      width: 100%;
      opacity: ${disabled ? 0.6 : 1};
      pointer-events: ${disabled ? 'none' : 'auto'};
    `;

    // Layout-specific styles
    let layoutStyles = '';

    switch (layout) {
      case 'vertical':
        layoutStyles = css`
          flex-direction: column;

          /* Spacing variations */
          ${spacing === 'tight' && css`
            gap: 0.5rem;
          `}

          ${spacing === 'normal' && css`
            gap: 0.75rem;
          `}

          ${spacing === 'loose' && css`
            gap: 1rem;
          `}
        `;
        break;

      case 'horizontal':
        layoutStyles = css`
          flex-direction: row;
          align-items: flex-start;

          /* Spacing variations */
          ${spacing === 'tight' && css`
            gap: 0.5rem;
          `}

          ${spacing === 'normal' && css`
            gap: 0.75rem;
          `}

          ${spacing === 'loose' && css`
            gap: 1rem;
          `}
        `;
        break;

      case 'grid':
        layoutStyles = css`
          display: grid;
          grid-template-columns: repeat(${columns}, 1fr);

          /* Spacing variations */
          ${spacing === 'tight' && css`
            gap: 0.5rem;
          `}

          ${spacing === 'normal' && css`
            gap: 0.75rem;
          `}

          ${spacing === 'loose' && css`
            gap: 1rem;
          `}
        `;
        break;
    }

    // Size-specific adjustments
    let sizeStyles = '';

    switch (size) {
      case 'sm':
        sizeStyles = css`
          ${spacing === 'tight' && css`
            gap: 0.375rem;
          `}

          ${spacing === 'normal' && css`
            gap: 0.5rem;
          `}

          ${spacing === 'loose' && css`
            gap: 0.75rem;
          `}
        `;
        break;

      case 'lg':
        sizeStyles = css`
          ${spacing === 'tight' && css`
            gap: 0.625rem;
          `}

          ${spacing === 'normal' && css`
            gap: 0.875rem;
          `}

          ${spacing === 'loose' && css`
            gap: 1.25rem;
          `}
        `;
        break;

      case 'xl':
        sizeStyles = css`
          ${spacing === 'tight' && css`
            gap: 0.75rem;
          `}

          ${spacing === 'normal' && css`
            gap: 1rem;
          `}

          ${spacing === 'loose' && css`
            gap: 1.5rem;
          `}
        `;
        break;
    }

    return css`
      ${baseStyles}
      ${layoutStyles}
      ${sizeStyles}
    `;
  };

  public override render(): ReactNode {
    const {
      children,
      className = '',
      testId
    } = this.props;

    return (
      <div
        className={cx('form-group', this.createFormGroupStyles(), className)}
        data-testid={testId}
      >
        {children}
      </div>
    );
  }
}

export default FormGroup;
