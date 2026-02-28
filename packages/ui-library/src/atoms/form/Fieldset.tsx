/**
 * Fieldset Atom - Accessible fieldset with legend support
 *
 * Provides semantic fieldset grouping with legend support,
 * proper accessibility attributes, and visual styling options.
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
 * Fieldset variant types
 */
export type FieldsetVariant = 'default' | 'outlined' | 'bordered' | 'minimal';

/**
 * Fieldset props interface
 */
export interface IFieldsetProps extends Omit<BaseComponentProps, 'ref' | 'onClick'> {
  /** Fieldset legend/title */
  legend?: ReactNode;

  /** Fieldset content */
  children: ReactNode;

  /** Fieldset variant */
  variant?: FieldsetVariant;

  /** Fieldset size variant */
  size?: ComponentSize;

  /** Whether fieldset is disabled */
  disabled?: boolean;

  /** Whether fieldset is required */
  required?: boolean;

  /** Custom legend element */
  legendElement?: ReactNode;

  /** Theme tokens */
  theme: ThemeTokens;
}

/**
 * Fieldset Component - Pure atom for accessible form field grouping
 */
class Fieldset extends PureComponent<IFieldsetProps> {
  /**
   * Create fieldset styles
   */
  private createFieldsetStyles = (): string => {
    const { theme, variant = 'default', disabled } = this.props;

    return css`
      display: block;
      border: none;
      margin: 0;
      padding: 0;
      opacity: ${disabled ? 0.6 : 1};
      pointer-events: ${disabled ? 'none' : 'auto'};

      /* Variant styles */
      ${variant === 'outlined' && css`
        border: 1px solid ${theme.colors.border};
        border-radius: ${theme.radius.md};
        padding: 1rem;
      `}

      ${variant === 'bordered' && css`
        border: 2px solid ${theme.colors.border};
        border-radius: ${theme.radius.lg};
        padding: 1.5rem;
        background-color: #ffffff;
      `}

      ${variant === 'minimal' && css`
        padding: 0.5rem 0;
      `}

      /* Focus styles for contained inputs */
      &:focus-within {
        ${variant === 'outlined' && css`
          border-color: #3b82f6;
          box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.2);
        `}

        ${variant === 'bordered' && css`
          border-color: #3b82f6;
          box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
        `}
      }
    `;
  };

  /**
   * Create legend styles
   */
  private createLegendStyles = (): string => {
    const { theme, size = 'md', variant = 'default' } = this.props;

    return css`
      display: block;
      margin-bottom: 0.75rem;
      font-weight: 600;
      color: ${theme.colors.text};
      padding: 0;

      /* Size variations */
      ${size === 'sm' && css`
        font-size: ${theme.typography.fontSize.xs};
        line-height: ${theme.typography.lineHeight.tight};
        margin-bottom: 0.5rem;
      `}

      ${size === 'md' && css`
        font-size: ${theme.typography.fontSize.sm};
        line-height: ${theme.typography.lineHeight.normal};
        margin-bottom: 0.75rem;
      `}

      ${size === 'lg' && css`
        font-size: ${theme.typography.fontSize.sm};
        line-height: ${theme.typography.lineHeight.relaxed};
        margin-bottom: 1rem;
      `}

      ${size === 'xl' && css`
        font-size: ${theme.typography.fontSize.base};
        line-height: ${theme.typography.lineHeight.loose};
        margin-bottom: 1.25rem;
      `}

      /* Variant-specific legend positioning */
      ${variant === 'outlined' && css`
        margin-bottom: 1rem;
        margin-left: 0;
        margin-right: 0;
        margin-top: 0;
      `}

      ${variant === 'bordered' && css`
        margin-bottom: 1.25rem;
        margin-left: 0;
        margin-right: 0;
        margin-top: 0;
      `}

      ${variant === 'minimal' && css`
        margin-bottom: 0.5rem;
        font-weight: 500;
      `}

      /* Required indicator */
      ${this.props.required && css`
        &::after {
          content: ' *';
          color: #ef4444;
          font-weight: 600;
        }
      `}
    `;
  };

  /**
   * Create content area styles
   */
  private createContentStyles = (): string => {
    const { variant = 'default' } = this.props;

    return css`
      display: flex;
      flex-direction: column;
      gap: 0.75rem;

      /* Variant-specific content spacing */
      ${variant === 'outlined' && css`
        gap: 1rem;
      `}

      ${variant === 'bordered' && css`
        gap: 1.25rem;
      `}

      ${variant === 'minimal' && css`
        gap: 0.5rem;
      `}
    `;
  };

  /**
   * Render legend content
   */
  private renderLegend(): ReactNode {
    const { legend, legendElement } = this.props;

    if (legendElement) {
      return legendElement;
    }

    if (!legend) {
      return null;
    }

    return (
      <legend className="fieldset-legend" style={this.createLegendStyles() as React.CSSProperties}>
        {legend}
      </legend>
    );
  }

  public override render(): ReactNode {
    const {
      children,
      className = '',
      testId
    } = this.props;

    return (
      <fieldset
        className={cx('fieldset', this.createFieldsetStyles(), className)}
        disabled={this.props.disabled}
        data-testid={testId}
      >
        {this.renderLegend()}
        <div className="fieldset-content" style={this.createContentStyles() as React.CSSProperties}>
          {children}
        </div>
      </fieldset>
    );
  }
}

export default Fieldset;
