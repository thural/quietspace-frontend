/**
 * Unified Badge Component - Consolidated Implementation
 * 
 * Consolidates all badge implementations into a single enterprise-grade
 * class-based component with comprehensive features and theme integration.
 * 
 * Features consolidated from:
 * - Badge.tsx (components/display/Badge) - BaseClassComponent implementation
 * - Badge.tsx (components/display/Badge/Badge) - Pure component implementation
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Consolidated
 */

import * as React from 'react';
import { PureComponent, forwardRef, ReactNode, RefObject } from 'react';
import { css, cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../utils/types';
import type { BaseComponentProps } from '../../utils/types';

/**
 * Badge variant type for visual styling
 */
export type BadgeVariant = 'filled' | 'outlined' | 'text';

/**
 * Badge color type for semantic coloring
 */
export type BadgeColor = 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info';

/**
 * Enhanced Badge component props interface
 * Consolidated from all implementations
 */
export interface IBadgeProps extends Omit<BaseComponentProps, 'ref' | 'id' | 'onClick'> {
  /** Badge content */
  children?: ReactNode;

  /** Badge variant for visual styling */
  variant?: BadgeVariant;

  /** Badge color for semantic meaning */
  color?: BadgeColor;

  /** Badge size */
  size?: ComponentSize;

  /** Left section content */
  leftSection?: ReactNode;

  /** Right section content */
  rightSection?: ReactNode;

  /** Whether badge is clickable */
  clickable?: boolean;

  /** Ref for component */
  ref?: RefObject<HTMLSpanElement>;

  /** Theme object for token access (required) */
  theme: ThemeTokens;

  /** Click handler */
  onClick?: (event: React.MouseEvent<HTMLSpanElement>) => void;
}

/**
 * Badge component state interface
 */
export interface IBadgeState {
  /** Whether badge has error */
  hasError?: boolean;

  /** Error details if any */
  error?: Error | null;
}

/**
 * Unified Badge Component - Forward Ref Wrapper
 */
const UnifiedBadge = React.forwardRef<HTMLSpanElement, IBadgeProps>(
  (
    {
      children,
      variant = 'filled',
      color = 'primary',
      size = 'md',
      leftSection,
      rightSection,
      clickable = false,
      className = '',
      testId = 'badge',
      onClick,
      theme,
      ...rest
    },
    ref
  ) => {
    return (
      <BadgeComponent
        ref={ref as any}
        variant={variant as any}
        color={color as any}
        size={size as any}
        leftSection={leftSection}
        rightSection={rightSection}
        clickable={clickable}
        className={className}
        testId={testId}
        onClick={onClick}
        theme={theme}
        {...rest}
      >
        {children}
      </BadgeComponent>
    );
  }
);

/**
 * Unified Badge Component Class
 * 
 * Enterprise-grade badge component that consolidates all features
 * from multiple implementations with comprehensive state management.
 */
class BadgeComponent extends PureComponent<IBadgeProps, IBadgeState> {
  static displayName = 'Badge';

  static defaultProps: Partial<IBadgeProps> = {
    variant: 'filled',
    size: 'md',
    color: 'primary',
    clickable: false,
    className: '',
    testId: 'badge'
  };

  constructor(props: IBadgeProps) {
    super(props);
    this.state = {
      hasError: false,
      error: null
    };
  }

  /**
   * Component did mount lifecycle with validation
   */
  componentDidMount(): void {
    this.validateProps();
  }

  /**
   * Validates component props
   * @throws {Error} When required props are missing
   */
  private validateProps = (): void => {
    const { theme } = this.props;
    if (!theme) {
      throw new Error('Badge component requires a theme prop for enterprise consistency');
    }
  };

  /**
   * Gets the theme for styling with validation
   * @returns {ThemeTokens} Theme tokens object
   */
  private getTheme = (): ThemeTokens => {
    const { theme } = this.props;
    if (!theme) {
      throw new Error('Badge component requires a theme prop');
    }
    return theme;
  };

  /**
   * Gets badge color based on theme and color prop
   * @returns {string} Color value from theme tokens
   */
  private getBadgeColor = (): string => {
    const { theme, color = 'primary' } = this.props;

    const colorMap: Record<BadgeColor, string> = {
      primary: theme.colors.brand[500],
      secondary: theme.colors.text.secondary,
      success: theme.colors.semantic.success,
      warning: theme.colors.semantic.warning,
      danger: theme.colors.semantic.error,
      info: theme.colors.semantic.info
    };

    return colorMap[color] || colorMap.primary;
  };

  /**
   * Gets badge background color based on variant
   * @returns {string} Background color value
   */
  private getBackgroundColor = (): string => {
    const { variant = 'filled' } = this.props;
    const badgeColor = this.getBadgeColor();

    switch (variant) {
      case 'filled': return badgeColor;
      case 'outlined': return 'transparent';
      case 'text': return 'transparent';
      default: return badgeColor;
    }
  };

  /**
   * Gets badge text color based on variant
   * @returns {string} Text color value
   */
  private getTextColor = (): string => {
    const { variant = 'filled' } = this.props;
    const badgeColor = this.getBadgeColor();

    switch (variant) {
      case 'filled': return this.getTheme().colors.text.inverse;
      case 'outlined': return badgeColor;
      case 'text': return badgeColor;
      default: return this.getTheme().colors.text.inverse;
    }
  };

  /**
   * Gets badge border based on variant
   * @returns {string} Border CSS value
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
   * Gets size styles based on size prop
   * @returns {string} CSS styles for size
   */
  private getSizeStyles = (): string => {
    const { theme, size = 'md' } = this.props;

    const sizeMap: Record<ComponentSize, string> = {
      xs: css`
        padding: ${theme.spacing.xs} ${theme.spacing.sm};
        font-size: ${theme.typography.fontSize.xs};
        border-radius: ${theme.radius.sm};
      `,
      sm: css`
        padding: ${theme.spacing.xs} ${theme.spacing.sm};
        font-size: ${theme.typography.fontSize.sm};
        border-radius: ${theme.radius.sm};
      `,
      md: css`
        padding: ${theme.spacing.xs} ${theme.spacing.md};
        font-size: ${theme.typography.fontSize.sm};
        border-radius: ${theme.radius.md};
      `,
      lg: css`
        padding: ${theme.spacing.sm} ${theme.spacing.md};
        font-size: ${theme.typography.fontSize.base};
        border-radius: ${theme.radius.md};
      `,
      xl: css`
        padding: ${theme.spacing.sm} ${theme.spacing.lg};
        font-size: ${theme.typography.fontSize.base};
        border-radius: ${theme.radius.lg};
      `
    };

    return sizeMap[size] || sizeMap.md;
  };

  /**
   * Gets interactive styles for clickable badges
   * @returns {string} CSS styles for interactions
   */
  private getInteractiveStyles = (): string => {
    if (!this.props.clickable) return '';

    return css`
      cursor: pointer;
      
      &:hover {
        opacity: 0.8;
        transform: translateY(-1px);
      }
      
      &:active {
        transform: translateY(0);
      }
      
      &:focus-visible {
        outline: 2px solid ${this.getTheme().colors.brand[300]};
        outline-offset: 2px;
      }
    `;
  };

  /**
   * Handles click events
   * @param {React.MouseEvent} event - Click event
   */
  private handleClick = (event: React.MouseEvent<HTMLSpanElement>): void => {
    const { clickable, onClick } = this.props;

    if (clickable && onClick) {
      onClick(event);
    }
  };

  /**
   * Creates comprehensive badge styles
   * @returns {string} Complete CSS styles
   */
  private createBadgeStyles = (): string => {
    const theme = this.getTheme();

    return css`
      display: inline-flex;
      align-items: center;
      gap: ${theme.spacing.xs};
      font-weight: ${theme.typography.fontWeight.medium};
      background: ${this.getBackgroundColor()};
      color: ${this.getTextColor()};
      border: ${this.getBorder()};
      ${this.getSizeStyles()}
      transition: all ${theme.animation.duration.normal} ${theme.animation.easing.ease};
      ${this.getInteractiveStyles()}
      
      /* High contrast mode support */
      @media (prefers-contrast: high) {
        border: 2px solid currentColor;
      }
      
      /* Reduced motion support */
      @media (prefers-reduced-motion: reduce) {
        transition: none;
      }
    `;
  };

  /**
   * Main render method
   * @returns {ReactNode} Rendered badge element
   */
  render(): React.ReactNode {
    const {
      children,
      leftSection,
      rightSection,
      className = '',
      testId = 'badge',
      theme,
      ...rest
    } = this.props;

    // Get theme for styling
    const badgeTheme = this.getTheme();

    // Generate styles
    const badgeStyles = this.createBadgeStyles();

    // Combine class names
    const combinedClassName = [
      badgeStyles,
      className
    ].filter(Boolean).join(' ');

    return (
      <span
        className={combinedClassName}
        data-testid={testId}
        onClick={this.handleClick}
        {...rest}
      >
        {leftSection}
        {children}
        {rightSection}
      </span>
    );
  }
}

// Set display names for debugging
UnifiedBadge.displayName = 'Badge';
BadgeComponent.displayName = 'Badge';

export default UnifiedBadge;
export { UnifiedBadge as Badge };
