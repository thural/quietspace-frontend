/**
 * Icon Atom - Icon component with sizing and theming
 * 
 * Basic icon component that supports different sizes and theme integration.
 * Can be used independently or as part of larger molecules and organisms.
 * 
 * @author QuietSpace UI Library
 * @version 5.0.0 - Atomic Design
 */

import * as React from 'react';
import { PureComponent, forwardRef, ReactNode } from 'react';
import { css, cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../utils/types';
import type { BaseComponentProps } from '../../utils/types';

/**
 * Icon size options
 */
export type IconSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl';

/**
 * Icon color options
 */
export type IconColor = 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info' | 'gray' | 'inherit';

/**
 * Icon props interface
 */
export interface IIconProps extends Omit<BaseComponentProps, 'ref' | 'onClick'> {
  /** Icon content (SVG, emoji, or text) */
  children: ReactNode;

  /** Icon size */
  size?: IconSize;

  /** Icon color */
  color?: IconColor;

  /** Whether to inherit color from parent */
  inheritColor?: boolean;

  /** Custom color value */
  customColor?: string;

  /** Theme tokens */
  theme: ThemeTokens;
}

/**
 * Icon Component - Pure atom for displaying icons
 */
class Icon extends PureComponent<IIconProps> {
  /**
   * Get size value in pixels
   */
  private getSizeValue = (size: IconSize): number => {
    const { theme } = this.props;

    const sizeMap = {
      xs: Number(theme.spacing.xs),
      sm: Number(theme.spacing.sm),
      md: Number(theme.spacing.md),
      lg: Number(theme.spacing.lg),
      xl: Number(theme.spacing.xl),
      '2xl': Number(theme.spacing.xl) * 1.25,
      '3xl': Number(theme.spacing.xl) * 1.5
    };

    return sizeMap[size] || sizeMap.md;
  };

  /**
   * Get color value
   */
  private getColorValue = (): string => {
    const { theme, color = 'inherit', inheritColor, customColor } = this.props;

    if (customColor) {
      return customColor;
    }

    if (inheritColor) {
      return 'currentColor';
    }

    const colorMap = {
      primary: theme.colors.brand[500],
      secondary: theme.colors.background.secondary,
      success: theme.colors.semantic.success,
      warning: theme.colors.semantic.warning,
      error: theme.colors.semantic.error,
      info: theme.colors.semantic.info,
      gray: theme.colors.neutral[500],
      inherit: 'currentColor'
    };

    return colorMap[color] || colorMap.inherit;
  };

  /**
   * Create icon styles
   */
  private createIconStyles = (): string => {
    const { size = 'md', className = '' } = this.props;
    const { theme } = this.props;
    const iconSize = this.getSizeValue(size);
    const iconColor = this.getColorValue();

    return css`
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: ${iconSize}px;
      height: ${iconSize}px;
      color: ${iconColor};
      font-size: ${iconSize}px;
      line-height: 1;
      transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};

      svg {
        width: 100%;
        height: 100%;
        fill: currentColor;
      }

      /* Hover states */
      &:hover {
        opacity: 0.8;
      }

      /* Focus states */
      &:focus {
        outline: 2px solid ${theme.colors.brand[300]};
        outline-offset: 2px;
        border-radius: ${theme.radius.sm};
      }

      /* Disabled state */
      &.icon-disabled {
        opacity: 0.5;
        cursor: not-allowed;
        pointer-events: none;
      }
    `;
  };

  public override render(): ReactNode {
    const { children, className = '', testId } = this.props;

    return (
      <span
        className={cx('icon', this.createIconStyles(), className)}
        data-testid={testId}
        role="img"
        aria-label="icon"
      >
        {children}
      </span>
    );
  }
}

/**
 * Forward ref wrapper for Icon
 */
const IconWithRef = forwardRef<HTMLSpanElement, IIconProps>(
  (props, ref) => {
    return <Icon {...props} ref={ref as any} />;
  }
);

IconWithRef.displayName = 'Icon';

export default IconWithRef;
