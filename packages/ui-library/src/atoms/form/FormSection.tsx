/**
 * FormSection Atom - Section dividers with titles and descriptions
 *
 * Provides visual section dividers for organizing form content
 * with optional titles, descriptions, and visual separators.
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
 * Form section separator types
 */
export type FormSectionSeparator = 'none' | 'line' | 'space' | 'border';

/**
 * Form section title alignment
 */
export type FormSectionTitleAlign = 'left' | 'center' | 'right';

/**
 * Form section props interface
 */
export interface IFormSectionProps extends Omit<BaseComponentProps, 'ref' | 'onClick'> {
  /** Section title */
  title?: ReactNode;

  /** Section description */
  description?: ReactNode;

  /** Section content */
  children?: ReactNode;

  /** Separator style */
  separator?: FormSectionSeparator;

  /** Title alignment */
  titleAlign?: FormSectionTitleAlign;

  /** Section size variant */
  size?: ComponentSize;

  /** Whether section is collapsible */
  collapsible?: boolean;

  /** Whether section is initially collapsed */
  defaultCollapsed?: boolean;

  /** Theme tokens */
  theme: ThemeTokens;
}

/**
 * Form section state interface
 */
export interface IFormSectionState {
  /** Whether section is collapsed */
  isCollapsed: boolean;
}

/**
 * Form Section Component - Pure atom for form section organization
 */
class FormSection extends PureComponent<IFormSectionProps, IFormSectionState> {
  constructor(props: IFormSectionProps) {
    super(props);

    this.state = {
      isCollapsed: props.defaultCollapsed || false
    };
  }

  /**
   * Handle section toggle
   */
  private handleToggle = () => {
    const { collapsible } = this.props;
    if (collapsible) {
      this.setState(prevState => ({
        isCollapsed: !prevState.isCollapsed
      }));
    }
  };

  /**
   * Create form section styles
   */
  private createFormSectionStyles = (): string => {
    const {
      theme,
      separator = 'space',
      size = 'md'
    } = this.props;

    return css`
      display: flex;
      flex-direction: column;
      width: 100%;

      /* Separator styles */
      ${separator === 'line' && css`
        border-bottom: 1px solid ${theme.colors.border};
        padding-bottom: 1.5rem;
        margin-bottom: 1.5rem;
      `}

      ${separator === 'border' && css`
        border: 1px solid ${theme.colors.border};
        border-radius: ${theme.radius.md};
        padding: 1.5rem;
        margin-bottom: 1.5rem;
      `}

      ${separator === 'space' && css`
        margin-bottom: 1.5rem;
      `}

      /* Size variations */
      ${size === 'sm' && css`
        margin-bottom: 1rem;

        ${separator === 'line' && css`
          padding-bottom: 1rem;
          margin-bottom: 1rem;
        `}

        ${separator === 'border' && css`
          padding: 1rem;
          margin-bottom: 1rem;
        `}
      `}

      ${size === 'lg' && css`
        margin-bottom: 2rem;

        ${separator === 'line' && css`
          padding-bottom: 2rem;
          margin-bottom: 2rem;
        `}

        ${separator === 'border' && css`
          padding: 2rem;
          margin-bottom: 2rem;
        `}
      `}

      ${size === 'xl' && css`
        margin-bottom: 2.5rem;

        ${separator === 'line' && css`
          padding-bottom: 2.5rem;
          margin-bottom: 2.5rem;
        `}

        ${separator === 'border' && css`
          padding: 2.5rem;
          margin-bottom: 2.5rem;
        `}
      `}
    `;
  };

  /**
   * Create section header styles
   */
  private createSectionHeaderStyles = (): string => {
    const { theme, titleAlign = 'left', collapsible, size = 'md' } = this.props;

    return css`
      display: flex;
      align-items: center;
      gap: 0.5rem;
      margin-bottom: ${this.props.title || this.props.description ? '0.75rem' : '0'};
      cursor: ${collapsible ? 'pointer' : 'default'};
      user-select: ${collapsible ? 'none' : 'auto'};

      /* Title alignment */
      justify-content: ${titleAlign === 'center' ? 'center' :
        titleAlign === 'right' ? 'flex-end' : 'flex-start'};

      /* Size variations */
      ${size === 'sm' && css`
        gap: 0.375rem;
        margin-bottom: ${this.props.title || this.props.description ? '0.5rem' : '0'};
      `}

      ${size === 'lg' && css`
        gap: 0.625rem;
        margin-bottom: ${this.props.title || this.props.description ? '1rem' : '0'};
      `}

      ${size === 'xl' && css`
        gap: 0.75rem;
        margin-bottom: ${this.props.title || this.props.description ? '1.25rem' : '0'};
      `}

      /* Hover effects for collapsible sections */
      ${collapsible && css`
        &:hover {
          opacity: 0.8;
        }

        .section-toggle-icon {
          transition: transform 0.2s ease-in-out;
          transform: ${this.state.isCollapsed ? 'rotate(0deg)' : 'rotate(180deg)'};
        }
      `}
    `;
  };

  /**
   * Create section title styles
   */
  private createSectionTitleStyles = (): string => {
    const { theme, size = 'md' } = this.props;

    return css`
      font-weight: 600;
      color: ${theme.colors.text};
      margin: 0;

      /* Size variations */
      ${size === 'sm' && css`
        font-size: ${theme.typography.fontSize.sm};
        line-height: ${theme.typography.lineHeight.tight};
      `}

      ${size === 'md' && css`
        font-size: ${theme.typography.fontSize.base};
        line-height: ${theme.typography.lineHeight.normal};
      `}

      ${size === 'lg' && css`
        font-size: ${theme.typography.fontSize.base};
        line-height: ${theme.typography.lineHeight.relaxed};
      `}

      ${size === 'xl' && css`
        font-size: ${theme.typography.fontSize.lg};
        line-height: ${theme.typography.lineHeight.loose};
      `}
    `;
  };

  /**
   * Create section description styles
   */
  private createSectionDescriptionStyles = (): string => {
    const { theme, size = 'md' } = this.props;

    return css`
      color: ${theme.colors.text.secondary};
      margin: 0.25rem 0 0 0;

      /* Size variations */
      ${size === 'sm' && css`
        font-size: ${theme.typography.fontSize.xs};
        line-height: ${theme.typography.lineHeight.tight};
      `}

      ${size === 'md' && css`
        font-size: ${theme.typography.fontSize.sm};
        line-height: ${theme.typography.lineHeight.tight};
      `}

      ${size === 'lg' && css`
        font-size: ${theme.typography.fontSize.base};
        line-height: ${theme.typography.lineHeight.normal};
      `}

      ${size === 'xl' && css`
        font-size: ${theme.typography.fontSize.base};
        line-height: ${theme.typography.lineHeight.relaxed};
      `}
    `;
  };

  /**
   * Create section content styles
   */
  private createSectionContentStyles = (): string => {
    return css`
      transition: all 0.3s ease-in-out;
      overflow: hidden;

      ${this.state.isCollapsed && css`
        max-height: 0;
        opacity: 0;
        margin-top: 0;
        margin-bottom: 0;
        padding-top: 0;
        padding-bottom: 0;
      `}
    `;
  };

  /**
   * Render toggle icon
   */
  private renderToggleIcon(): ReactNode {
    const { collapsible } = this.props;
    const { isCollapsed } = this.state;

    if (!collapsible) {
      return null;
    }

    return (
      <svg
        className="section-toggle-icon"
        width="16"
        height="16"
        fill="currentColor"
        viewBox="0 0 20 20"
        aria-hidden="true"
      >
        <path
          fillRule="evenodd"
          d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
          clipRule="evenodd"
        />
      </svg>
    );
  }

  public override render(): ReactNode {
    const {
      title,
      description,
      children,
      collapsible,
      className = '',
      testId
    } = this.props;

    const { isCollapsed } = this.state;
    const hasHeader = title || (description && collapsible);

    return (
      <section
        className={cx('form-section', this.createFormSectionStyles(), className)}
        data-testid={testId}
      >
        {hasHeader && (
          <header
            className="form-section-header"
            style={this.createSectionHeaderStyles() as React.CSSProperties}
            onClick={this.handleToggle}
            role={collapsible ? 'button' : undefined}
            tabIndex={collapsible ? 0 : undefined}
            aria-expanded={collapsible ? !isCollapsed : undefined}
          >
            {title && (
              <h3 className="form-section-title" style={this.createSectionTitleStyles() as React.CSSProperties}>
                {title}
              </h3>
            )}
            {this.renderToggleIcon()}
          </header>
        )}

        {description && (
          <p className="form-section-description" style={this.createSectionDescriptionStyles() as React.CSSProperties}>
            {description}
          </p>
        )}

        {children && (
          <div
            className="form-section-content"
            style={this.createSectionContentStyles() as React.CSSProperties}
            aria-hidden={collapsible ? isCollapsed : undefined}
          >
            {children}
          </div>
        )}
      </section>
    );
  }
}

export default FormSection;
