/**
 * Enterprise Skeleton Component
 * 
 * A skeleton loading component that replaces the original Skeleton component
 * with enhanced theme integration and enterprise patterns.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import React, { PureComponent, ReactNode } from 'react';
import { BaseClassComponent } from '../base/BaseClassComponent';
import { ISkeletonProps } from './Skeleton/interfaces/ISkeleton';
import { IBaseComponentState } from '../base/BaseClassComponent';
import { createSkeletonContainerStyles } from './Skeleton/styles/Skeleton.styles';

/**
 * Skeleton Component State
 */
interface ISkeletonState extends IBaseComponentState {
  // No additional state needed
}

/**
 * Skeleton Component
 * 
 * A versatile skeleton loading component for displaying placeholder
 * content during loading states with consistent styling and theme integration.
 * 
 * Features:
 * - Multiple variants (text, circular, rectangular)
 * - Customizable dimensions and sizing
 * - Theme integration with Emotion CSS
 * - Enterprise BaseClassComponent pattern
 * - Smooth loading animations
 */
export class Skeleton extends BaseClassComponent<ISkeletonProps, ISkeletonState> {
  static defaultProps: Partial<ISkeletonProps> = {
    variant: 'rectangular',
    size: 'md',
    visible: true
  };

  protected override getInitialState(): Partial<ISkeletonState> {
    return {
      mounted: false
    };
  }

  /**
   * Render main component
   */
  protected override renderContent(): ReactNode {
    const {
      width,
      height,
      variant = 'rectangular',
      size,
      radius,
      visible = true,
      theme,
      className,
      testId
    } = this.props;

    if (!visible) {
      return null;
    }

    if (!theme) {
      throw new Error('Skeleton component requires a theme prop');
    }

    return (
      <div
        className={[
          createSkeletonContainerStyles(
            theme,
            width,
            height,
            variant,
            size,
            radius
          ),
          className || ''
        ].join(' ')}
        data-testid={testId || 'skeleton'}
        role="presentation"
        aria-hidden="true"
      />
    );
  }
}

const {
  width,
  height,
  radius,
  variant,
  size,
  visible,
  className,
  testId,
  theme,
  ...props
} = this.props;

if (!visible) return null;

const widthValue = this.convertDimension(theme, width);
const heightValue = this.convertDimension(theme, height);
const defaultDimensions = this.getDefaultDimensions(theme, variant);

// Size-based dimensions using theme tokens
let sizeStyles = '';
if (size) {
  const sizeMap = {
    xs: { width: getSpacing(theme, 'xs'), height: getSpacing(theme, 'xs') },
    sm: { width: getSpacing(theme, 'sm'), height: getSpacing(theme, 'sm') },
    md: { width: getSpacing(theme, 'md'), height: getSpacing(theme, 'md') },
    lg: { width: getSpacing(theme, 'lg'), height: getSpacing(theme, 'lg') },
    xl: { width: getSpacing(theme, 'xl'), height: getSpacing(theme, 'xl') }
  };
  const dimensions = sizeMap[size];
  if (dimensions) {
    sizeStyles = `
                    width: ${dimensions.width};
                    height: ${dimensions.height};
                `;
  }
}

// Text variant styles
let textStyles = '';
if (variant === 'text') {
  textStyles = `
                height: ${getTypography(theme, 'fontSize.base')};
                width: 60%;
                margin-bottom: ${getSpacing(theme, 'sm')};
            `;
}

// Border radius styles
const getRadiusValue = () => {
  if (variant === 'circular') return getRadius(theme, 'round');
  if (variant === 'text') return getRadius(theme, 'sm');
  return getRadius(theme, radius || 'md');
};

const skeletonStyles = css`
            width: ${widthValue || defaultDimensions.width};
            height: ${heightValue || defaultDimensions.height};
            border-radius: ${getRadiusValue()};
            
            ${sizeStyles}
            ${textStyles}
            
            /* Use getSkeletonStyles utility for consistent skeleton appearance */
            ${getSkeletonStyles(theme || {} as any)}
            
            /* Subtle animation on hover */
            &:hover {
                opacity: 0.8;
            }
        `;

return (
  <div
    css={skeletonStyles}
    className={className}
    data-testid={testId}
    {...props}
  />
);
}
}

// Set display name for debugging
(Skeleton as any).displayName = 'Skeleton';

export default Skeleton;
