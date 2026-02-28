/**
 * FormActions Atom - Action button containers for forms
 *
 * Provides consistent layout and styling for form action buttons
 * (submit, cancel, reset) with proper spacing and alignment options.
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
 * Form actions alignment types
 */
export type FormActionsAlign = 'left' | 'center' | 'right' | 'space-between' | 'space-around';

/**
 * Form actions layout types
 */
export type FormActionsLayout = 'horizontal' | 'vertical' | 'stacked';

/**
 * Form actions props interface
 */
export interface IFormActionsProps extends Omit<BaseComponentProps, 'ref' | 'onClick'> {
  /** Action buttons/content */
  children: ReactNode;

  /** Actions alignment */
  align?: FormActionsAlign;

  /** Actions layout */
  layout?: FormActionsLayout;

  /** Actions size variant */
  size?: ComponentSize;

  /** Whether actions are disabled */
  disabled?: boolean;

  /** Custom spacing */
  spacing?: 'tight' | 'normal' | 'loose';

  /** Theme tokens */
  theme: ThemeTokens;
}

/**
 * Form Actions Component - Pure atom for form action button containers
 */
class FormActions extends PureComponent<IFormActionsProps> {
  /**
   * Create form actions styles
   */
  private createFormActionsStyles = (): string => {
    const {
      theme,
      align = 'right',
      layout = 'horizontal',
      spacing = 'normal',
      disabled
    } = this.props;

    // Base styles
    let baseStyles = css`
      display: flex;
      opacity: ${disabled ? 0.6 : 1};
      pointer-events: ${disabled ? 'none' : 'auto'};
      margin-top: 1.5rem;
    `;

    // Layout-specific styles
    let layoutStyles = '';

    switch (layout) {
      case 'horizontal':
        layoutStyles = css`
          flex-direction: row;
          align-items: center;
        `;
        break;

      case 'vertical':
        layoutStyles = css`
          flex-direction: column;
          align-items: stretch;
        `;
        break;

      case 'stacked':
        layoutStyles = css`
          flex-direction: column;
          align-items: stretch;

          /* Mobile-first responsive stacking */
          @media (min-width: 640px) {
            flex-direction: row;
            justify-content: ${align === 'center' ? 'center' :
                              align === 'right' ? 'flex-end' :
                              align === 'space-between' ? 'space-between' :
                              align === 'space-around' ? 'space-around' : 'flex-start'};
          }
        `;
        break;
    }

    // Alignment styles (only for horizontal layouts)
    let alignmentStyles = '';
    if (layout === 'horizontal') {
      switch (align) {
        case 'left':
          alignmentStyles = css`justify-content: flex-start;`;
          break;
        case 'center':
          alignmentStyles = css`justify-content: center;`;
          break;
        case 'right':
          alignmentStyles = css`justify-content: flex-end;`;
          break;
        case 'space-between':
          alignmentStyles = css`justify-content: space-between;`;
          break;
        case 'space-around':
          alignmentStyles = css`justify-content: space-around;`;
          break;
      }
    }

    // Spacing styles
    let spacingStyles = '';

    switch (spacing) {
      case 'tight':
        spacingStyles = css`
          gap: 0.5rem;
          margin-top: 1rem;
        `;
        break;

      case 'normal':
        spacingStyles = css`
          gap: 0.75rem;
          margin-top: 1.5rem;
        `;
        break;

      case 'loose':
        spacingStyles = css`
          gap: 1rem;
          margin-top: 2rem;
        `;
        break;
    }

    return css`
      ${baseStyles}
      ${layoutStyles}
      ${alignmentStyles}
      ${spacingStyles}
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
        className={cx('form-actions', this.createFormActionsStyles(), className)}
        data-testid={testId}
      >
        {children}
      </div>
    );
  }
}

export default FormActions;
