/**
 * Badge Component - Pure UI Component
 * 
 * Pure badge component that renders UI without internal state management.
 * All business logic is handled by BadgeContainer.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0 - Pure Component Pattern
 */

import React, { PureComponent, ReactNode } from 'react';
import { cx } from '@emotion/css';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Badge component props interface
 */
export interface IBadgeProps {
  /** Badge content */
  children?: ReactNode;
  /** Badge variant */
  variant?: 'filled' | 'outlined' | 'text';
  /** Badge color */
  color?: 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info';
  /** Badge size */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  /** Left section content */
  leftSection?: ReactNode;
  /** Right section content */
  rightSection?: ReactNode;
  /** Theme tokens object - required for enterprise consistency */
  theme: ThemeTokens;
  /** Additional CSS class name */
  className?: string;
  /** Test ID for testing */
  testId?: string;
  /** Click handler */
  onClick?: () => void;
  /** Is clickable */
  clickable?: boolean;
}

/**
 * Badge Pure Component
 * 
 * Renders a badge without internal state management.
 * All business logic is handled by container component.
 */
export class Badge extends PureComponent<IBadgeProps> {
  static displayName = 'Badge';

  static defaultProps: Partial<IBadgeProps> = {
    variant: 'filled',
    size: 'md',
    color: 'primary',
    clickable: false
  };

  /**
   * Get badge color based on theme and color prop
   */
  private getBadgeColor = (): string => {
    const { theme, color = 'primary' } = this.props;
    
    switch (color) {
      case 'primary': return theme.colors.brand[500];
      case 'secondary': return theme.colors.text.secondary;
      case 'success': return theme.colors.success[500];
      case 'warning': return theme.colors.warning[500];
      case 'danger': return theme.colors.danger[500];
      case 'info': return theme.colors.info[500];
      default: return theme.colors.brand[500];
    }
  };

  /**
   * Get badge background color
   */
  private getBackgroundColor = (): string => {
    const { theme, variant = 'filled' } = this.props;
    const badgeColor = this.getBadgeColor();

    switch (variant) {
      case 'filled': return badgeColor;
      case 'outlined': return 'transparent';
      case 'text': return 'transparent';
      default: return badgeColor;
    }
  };

  /**
   * Get badge text color
   */
  private getTextColor = (): string => {
    const { theme, variant = 'filled' } = this.props;
    const badgeColor = this.getBadgeColor();

    switch (variant) {
      case 'filled': return theme.colors.text.inverse;
      case 'outlined': return badgeColor;
      case 'text': return badgeColor;
      default: return theme.colors.text.inverse;
    }
  };

  /**
   * Get badge border
   */
  private getBorder = (): string => {
    const { variant = 'filled' } = this.props;
    const badgeColor = this.getBadgeColor();

    switch (variant) {
      case 'outlined': return `1px solid ${badgeColor}`;
      case 'filled':
      case 'text':
      default: return 'none';
    }
  };

  /**
   * Get badge size styles
   */
  private getSizeStyles = (): string => {
    const { theme, size = 'md' } = this.props;

    switch (size) {
      case 'xs': return css`
        padding: ${theme.spacing.xs} ${theme.spacing.sm};
        font-size: ${theme.typography.fontSize.xs};
        border-radius: ${theme.radius.sm};
      `;
      case 'sm': return css`
        padding: ${theme.spacing.xs} ${theme.spacing.sm};
        font-size: ${theme.typography.fontSize.sm};
        border-radius: ${theme.radius.sm};
      `;
      case 'md': return css`
        padding: ${theme.spacing.xs} ${theme.spacing.md};
        font-size: ${theme.typography.fontSize.sm};
        border-radius: ${theme.radius.md};
      `;
      case 'lg': return css`
        padding: ${theme.spacing.sm} ${theme.spacing.md};
        font-size: ${theme.typography.fontSize.base};
        border-radius: ${theme.radius.md};
      `;
      case 'xl': return css`
        padding: ${theme.spacing.sm} ${theme.spacing.lg};
        font-size: ${theme.typography.fontSize.base};
        border-radius: ${theme.radius.lg};
      `;
      default: return css`
        padding: ${theme.spacing.xs} ${theme.spacing.md};
        font-size: ${theme.typography.fontSize.sm};
        border-radius: ${theme.radius.md};
      `;
    }
  };

  /**
   * Handle click
   */
  private handleClick = (): void => {
    const { onClick, clickable } = this.props;
    if (onClick && clickable) {
      onClick();
    }
  };

  /**
   * Main render method
   */
  override render(): ReactNode {
    const {
      children,
      leftSection,
      rightSection,
      theme,
      className,
      testId,
      clickable = false
    } = this.props;

    if (!theme) {
      throw new Error('Badge component requires a theme prop');
    }

    const badgeStyles = css`
      display: inline-flex;
      align-items: center;
      gap: ${theme.spacing.xs};
      font-weight: ${theme.typography.fontWeight.medium};
      background: ${this.getBackgroundColor()};
      color: ${this.getTextColor()};
      border: ${this.getBorder()};
      ${this.getSizeStyles()}
      transition: all ${theme.animation.duration.normal} ${theme.animation.easing.ease};
      ${clickable ? css`
        cursor: pointer;
        
        &:hover {
          opacity: 0.8;
          transform: translateY(-1px);
        }
        
        &:active {
          transform: translateY(0);
        }
      ` : ''}
    `;

    return (
      <span
        className={cx(badgeStyles, className)}
        data-testid={testId}
        onClick={this.handleClick}
      >
        {leftSection}
        {children}
        {rightSection}
      </span>
    );
  }
}

export default Badge;
