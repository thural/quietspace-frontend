/**
 * Unified Image Component - Consolidated Implementation
 * 
 * Consolidates all image implementations into a single enterprise-grade
 * class-based component with comprehensive features and theme integration.
 * 
 * Features consolidated from:
 * - Image.tsx (atoms/Image) - PureComponent with state management
 * - Image.tsx (components/display/Image) - PureComponent with enhanced styling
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
 * Image fit type for object-fit CSS property
 */
export type ImageFit = 'contain' | 'cover' | 'fill' | 'none' | 'scale-down';

/**
 * Enhanced Image component props interface
 * Consolidated from all implementations
 */
export interface IImageProps extends Omit<BaseComponentProps, 'ref' | 'id' | 'onClick'> {
  /** Image source URL */
  src?: string;

  /** Alt text for accessibility */
  alt?: string;

  /** Image width */
  width?: string | number;

  /** Image height */
  height?: string | number;

  /** Border radius */
  radius?: string | number;

  /** Object fit property */
  fit?: ImageFit;

  /** Whether image is responsive */
  responsive?: boolean;

  /** Whether image has hover effects */
  hover?: boolean;

  /** Loading state */
  isLoading?: boolean;

  /** Error state */
  hasError?: boolean;

  /** Fallback content for error state */
  fallback?: ReactNode;

  /** Placeholder content for loading state */
  placeholder?: ReactNode;

  /** Ref for component */
  ref?: RefObject<HTMLImageElement>;

  /** Theme object for token access (required) */
  theme: ThemeTokens;

  /** Image load handler */
  onLoad?: (event: React.SyntheticEvent<HTMLImageElement>) => void;

  /** Image error handler */
  onError?: (event: React.SyntheticEvent<HTMLImageElement>) => void;

  /** Click handler */
  onClick?: (event: React.MouseEvent<HTMLImageElement>) => void;

  /** Mouse enter handler */
  onMouseEnter?: (event: React.MouseEvent<HTMLImageElement>) => void;

  /** Mouse leave handler */
  onMouseLeave?: (event: React.MouseEvent<HTMLImageElement>) => void;
}

/**
 * Image component state interface
 */
export interface IImageState {
  /** Whether image has failed to load */
  hasError?: boolean;

  /** Whether image is currently loading */
  isLoading?: boolean;

  /** Error details if any */
  error?: Error | null;
}

/**
 * Unified Image Component - Forward Ref Wrapper
 */
const UnifiedImage = React.forwardRef<HTMLImageElement, IImageProps>(
  (
    {
      src,
      alt = '',
      width,
      height,
      radius = '0',
      fit = 'cover',
      responsive = false,
      hover = false,
      isLoading = false,
      hasError = false,
      fallback,
      placeholder,
      className = '',
      testId = 'image',
      onLoad,
      onError,
      onClick,
      onMouseEnter,
      onMouseLeave,
      theme,
      ...rest
    },
    ref
  ) => {
    return (
      <ImageComponent
        ref={ref as any}
        src={src}
        alt={alt}
        width={width}
        height={height}
        radius={radius}
        fit={fit as any}
        responsive={responsive}
        hover={hover}
        isLoading={isLoading}
        hasError={hasError}
        fallback={fallback}
        placeholder={placeholder}
        className={className}
        testId={testId}
        onLoad={onLoad}
        onError={onError}
        onClick={onClick}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
        theme={theme}
        {...rest}
      />
    );
  }
);

/**
 * Unified Image Component Class
 * 
 * Enterprise-grade image component that consolidates all features
 * from multiple implementations with comprehensive state management.
 */
class ImageComponent extends PureComponent<IImageProps, IImageState> {
  static displayName = 'Image';

  static defaultProps: Partial<IImageProps> = {
    alt: '',
    radius: '0',
    fit: 'cover',
    responsive: false,
    hover: false,
    isLoading: false,
    hasError: false,
    className: '',
    testId: 'image'
  };

  constructor(props: IImageProps) {
    super(props);
    this.state = {
      hasError: props.hasError || false,
      isLoading: !!props.src,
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
   * Component did update lifecycle
   */
  componentDidUpdate(prevProps: IImageProps): void {
    // Update error state if error prop changed
    if (prevProps.hasError !== this.props.hasError) {
      this.setState({ hasError: this.props.hasError || false });
    }

    // Update loading state if src changed
    if (prevProps.src !== this.props.src) {
      this.setState({ isLoading: !!this.props.src });
    }
  }

  /**
   * Validates component props
   * @throws {Error} When required props are missing
   */
  private validateProps = (): void => {
    const { theme } = this.props;
    if (!theme) {
      throw new Error('Image component requires a theme prop for enterprise consistency');
    }
  };

  /**
   * Gets the theme for styling with validation
   * @returns {ThemeTokens} Theme tokens object
   */
  private getTheme = (): ThemeTokens => {
    const { theme } = this.props;
    if (!theme) {
      throw new Error('Image component requires a theme prop');
    }
    return theme;
  };

  /**
   * Gets border radius value
   * @returns {string} Border radius CSS value
   */
  private getRadiusValue = (): string => {
    const { theme, radius = '0' } = this.props;

    if (typeof radius === 'number') return `${radius}px`;
    if (typeof radius === 'string') {
      const radiusMap: Record<string, string> = {
        sm: theme.radius.sm,
        md: theme.radius.md,
        lg: theme.radius.lg,
        xl: theme.radius.xl,
        round: theme.radius.round,
        none: '0'
      };
      return radiusMap[radius] || radius;
    }
    return '0';
  };

  /**
   * Gets responsive styles
   * @returns {string} CSS styles for responsive behavior
   */
  private getResponsiveStyles = (): string => {
    if (!this.props.responsive) return '';

    const theme = this.getTheme();

    return css`
      max-width: 100%;
      height: auto;
      
      @media (max-width: ${theme.breakpoints.sm}) {
        border-radius: ${theme.radius.sm};
      }
      
      @media (max-width: ${theme.breakpoints.xs}) {
        border-radius: ${theme.radius.sm};
      }
    `;
  };

  /**
   * Gets hover styles
   * @returns {string} CSS styles for hover effects
   */
  private getHoverStyles = (): string => {
    if (!this.props.hover) return '';

    return css`
      transition: all ${this.getTheme().animation.duration.fast} ${this.getTheme().animation.easing.ease};
      
      &:hover {
        transform: scale(1.05);
        box-shadow: ${this.getTheme().shadows.md};
      }
    `;
  };

  /**
   * Gets loading styles
   * @returns {string} CSS styles for loading state
   */
  private getLoadingStyles = (): string => {
    if (!this.state.isLoading) return '';

    return css`
      opacity: 0.6;
      filter: blur(1px);
    `;
  };

  /**
   * Gets error styles
   * @returns {string} CSS styles for error state
   */
  private getErrorStyles = (): string => {
    if (!this.state.hasError) return '';

    return css`
      opacity: 0.4;
      filter: grayscale(100%);
    `;
  };

  /**
   * Creates comprehensive image styles
   * @returns {string} Complete CSS styles
   */
  private createImageStyles = (): string => {
    const theme = this.getTheme();
    const { width, height, fit = 'cover' } = this.props;

    return css`
      display: block;
      object-fit: ${fit};
      border-radius: ${this.getRadiusValue()};
      transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
      ${width && css`width: ${typeof width === 'number' ? `${width}px` : width};`}
      ${height && css`height: ${typeof height === 'number' ? `${height}px` : height};`}
      ${this.getResponsiveStyles()}
      ${this.getHoverStyles()}
      ${this.getLoadingStyles()}
      ${this.getErrorStyles()}
      
      /* High contrast mode support */
      @media (prefers-contrast: high) {
        border: 2px solid currentColor;
      }
      
      /* Reduced motion support */
      @media (prefers-reduced-motion: reduce) {
        transition: none;
      }
      
      &:focus-visible {
        outline: 2px solid ${theme.colors.brand[300]};
        outline-offset: 2px;
      }
    `;
  };

  /**
   * Handles image load success
   * @param {React.SyntheticEvent} event - Load event
   */
  private handleLoad = (event: React.SyntheticEvent<HTMLImageElement>): void => {
    this.setState({ hasError: false, isLoading: false, error: null });
    this.props.onLoad?.(event);
  };

  /**
   * Handles image load error
   * @param {React.SyntheticEvent} event - Error event
   */
  private handleError = (event: React.SyntheticEvent<HTMLImageElement>): void => {
    this.setState({ hasError: true, isLoading: false, error: new Error('Failed to load image') });
    this.props.onError?.(event);
  };

  /**
   * Renders loading placeholder
   * @returns {ReactNode} Loading placeholder element
   */
  private renderLoadingPlaceholder = (): ReactNode => {
    const { placeholder } = this.props;

    if (placeholder) return placeholder;

    return (
      <div
        className={css`
          display: flex;
          align-items: center;
          justify-content: center;
          background-color: ${this.getTheme().colors.background.secondary};
          color: ${this.getTheme().colors.text.secondary};
          font-size: ${this.getTheme().typography.fontSize.sm};
          border-radius: ${this.getRadiusValue()};
        `}
      >
        Loading...
      </div>
    );
  };

  /**
   * Renders error fallback
   * @returns {ReactNode} Error fallback element
   */
  private renderErrorFallback = (): ReactNode => {
    const { fallback } = this.props;

    if (fallback) return fallback;

    return (
      <div
        className={css`
          display: flex;
          align-items: center;
          justify-content: center;
          background-color: ${this.getTheme().colors.background.secondary};
          color: ${this.getTheme().colors.text.secondary};
          font-size: ${this.getTheme().typography.fontSize.sm};
          border-radius: ${this.getRadiusValue()};
        `}
      >
        ⚠️ Failed to load
      </div>
    );
  };

  /**
   * Main render method
   * @returns {ReactNode} Rendered image element
   */
  render(): React.ReactNode {
    const {
      src,
      alt = '',
      className = '',
      testId = 'image',
      theme,
      onClick,
      onMouseEnter,
      onMouseLeave,
      ...rest
    } = this.props;

    const { hasError, isLoading } = this.state;

    // Get theme for styling
    const imageTheme = this.getTheme();

    // Generate styles
    const imageStyles = this.createImageStyles();

    // Combine class names
    const combinedClassName = [
      imageStyles,
      className
    ].filter(Boolean).join(' ');

    // Determine what to render
    if (isLoading && !src) {
      return this.renderLoadingPlaceholder();
    }

    if (hasError) {
      return this.renderErrorFallback();
    }

    return (
      <img
        className={combinedClassName}
        src={src}
        alt={alt}
        onLoad={this.handleLoad}
        onError={this.handleError}
        onClick={onClick}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
        data-testid={testId}
        {...rest}
      />
    );
  }
}

// Set display names for debugging
UnifiedImage.displayName = 'Image';
ImageComponent.displayName = 'Image';

export default UnifiedImage;
export { UnifiedImage as Image };
