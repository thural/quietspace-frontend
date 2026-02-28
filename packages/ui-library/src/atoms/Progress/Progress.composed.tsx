/**
 * Composed Progress Component - Atomic Composition Implementation
 * 
 * Refactored to use smaller atomic components (Container)
 * following proper separation of concerns and single responsibility principles.
 * 
 * This demonstrates DRY principle through composition rather than consolidation.
 * 
 * @author QuietSpace UI Library
 * @version 5.0.0 - Atomic Composition
 */

import * as React from 'react';
import { PureComponent, forwardRef, ReactNode, RefObject } from 'react';
import { css, cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../utils/types';
import type { BaseComponentProps } from '../../utils/types';
import Container from '../Container/Container';

/**
 * Progress component color variants
 */
export type ProgressColor = 'primary' | 'success' | 'warning' | 'error' | 'info';

/**
 * Composed Progress component props interface
 */
export interface IComposedProgressProps extends Omit<BaseComponentProps, 'ref' | 'id'> {
  /** Current progress value */
  value?: number;

  /** Maximum progress value */
  max?: number;

  /** Size variant */
  size?: ComponentSize;

  /** Progress color variant */
  color?: ProgressColor;

  /** Whether to show striped pattern */
  striped?: boolean;

  /** Whether to animate stripes */
  animated?: boolean;

  /** Theme object for token access (required) */
  theme: ThemeTokens;

  /** Ref for component */
  forwardedRef?: RefObject<HTMLDivElement>;
}

/**
 * Composed Progress Component State
 */
interface IComposedProgressState {
  /** Whether component has error */
  hasError?: boolean;

  /** Error details if any */
  error?: Error | null;
}

/**
 * Composed Progress Component - Forward Ref Wrapper
 */
const ComposedProgress = forwardRef<HTMLDivElement, IComposedProgressProps>(
  (props, ref) => {
    return <ComposedProgressComponent {...props} forwardedRef={ref as RefObject<HTMLDivElement>} />;
  }
);

/**
 * Composed Progress Component Class
 * 
 * Demonstrates atomic composition by using Container atoms
 * instead of implementing everything in one large component.
 */
class ComposedProgressComponent extends PureComponent<IComposedProgressProps, IComposedProgressState> {
  static displayName = 'ComposedProgress';

  static defaultProps: Partial<IComposedProgressProps> = {
    value: 0,
    max: 100,
    size: 'md',
    color: 'primary',
    striped: false,
    animated: false,
    className: '',
    testId: 'composed-progress'
  };

  constructor(props: IComposedProgressProps) {
    super(props);

    this.state = {
      hasError: false,
      error: null
    };
  }

  /**
   * Component did mount lifecycle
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
      throw new Error('Progress component requires a theme prop for enterprise consistency');
    }
  };

  /**
   * Gets the theme for styling with validation
   * @returns {ThemeTokens} Theme tokens object
   */
  private getTheme = (): ThemeTokens => {
    const { theme } = this.props;
    if (!theme) {
      throw new Error('Progress component requires a theme prop');
    }
    return theme;
  };

  /**
   * Gets size value from ComponentSize
   * @param {ComponentSize} size - Size input
   * @returns {string} Size mapping
   */
  private getSizeValue = (size?: ComponentSize): string => {
    const sizeMap: Record<ComponentSize, string> = {
      xs: '4px',
      sm: '6px',
      md: '8px',
      lg: '12px',
      xl: '16px'
    };
    return sizeMap[size || 'md'] || sizeMap.md;
  };

  /**
   * Gets container styles
   * @returns {React.CSSProperties} Container styles
   */
  private getContainerStyles = (): React.CSSProperties => {
    const theme = this.getTheme();
    const { size = 'md' } = this.props;

    const height = this.getSizeValue(size);

    return {
      position: 'relative',
      display: 'block',
      width: '100%',
      height: height,
      backgroundColor: theme.colors?.background?.tertiary || '#f8f9fa',
      borderRadius: theme.radius?.md || '8px',
      overflow: 'hidden'
    };
  };

  /**
   * Gets progress bar styles
   * @returns {React.CSSProperties} Progress bar styles
   */
  private getProgressBarStyles = (): React.CSSProperties => {
    const theme = this.getTheme();
    const { value = 0, max = 100, color = 'primary', striped = false, animated = false } = this.props;

    const percentage = Math.min(Math.max((value / max) * 100, 0), 100);
    const colorValue = this.getColorValue(color);

    return {
      height: '100%',
      backgroundColor: colorValue.background,
      borderRadius: theme.radius?.md || '8px',
      transition: animated ? `width ${theme.animation?.duration?.slow || '1s'} ${theme.animation?.easing?.ease || 'ease'}` : 'none',
      width: `${percentage}%`,
      ...(striped && {
        backgroundImage: `
          linear-gradient(
            45deg,
            transparent 25%,
            rgba(255, 255, 255, 0.15) 25%,
            rgba(255, 255, 255, 0.15) 50%,
            transparent 50%,
            transparent 75%,
            rgba(255, 255, 255, 0.15) 75%,
            transparent 75%
          )
        `,
        backgroundSize: `${theme.spacing?.lg || '24px'} ${theme.spacing?.lg || '24px'}`,
        ...(animated && {
          animation: 'progressStripes 1s linear infinite'
        })
      })
    };
  };

  /**
   * Gets color value based on color variant
   * @param {ProgressColor} color - Color variant
   * @returns {Object} Color values
   */
  private getColorValue = (color: ProgressColor): { background: string } => {
    const theme = this.getTheme();

    const colorMap: Record<ProgressColor, string> = {
      primary: theme.colors?.brand?.[500] || '#007bff',
      success: theme.colors?.semantic?.success || '#28a745',
      warning: theme.colors?.semantic?.warning || '#ffc107',
      error: theme.colors?.semantic?.error || '#dc3545',
      info: theme.colors?.semantic?.info || '#17a2b8'
    };

    return {
      background: colorMap[color] || colorMap.primary
    };
  };

  /**
   * Gets animation styles
   * @returns {React.CSSProperties} Animation styles
   */
  private getAnimationStyles = (): React.CSSProperties => {
    return {
      position: 'absolute',
      top: 0,
      left: 0,
      bottom: 0,
      right: 0,
      background: 'inherit',
      borderRadius: 'inherit'
    };
  };

  /**
   * Main render method
   * @returns {ReactNode} Rendered Progress element
   */
  public render(): React.ReactNode {
    const {
      className = '',
      testId = 'composed-progress',
      theme,
      value = 0,
      max = 100,
      ...rest
    } = this.props;

    return (
      <div
        ref={this.props.forwardedRef}
        className={cx('composed-progress', className)}
        style={this.getContainerStyles()}
        data-testid={testId}
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={max}
      >
        <div style={this.getProgressBarStyles()} />
        <div style={this.getAnimationStyles()} />
      </div>
    );
  }
}

// Set display name for forwardRef wrapper
ComposedProgress.displayName = 'ComposedProgress';

export default ComposedProgress;
export { ComposedProgress as Progress };
