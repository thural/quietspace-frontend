/**
 * Composed Image Component - Atomic Composition Implementation
 * 
 * Refactored to use smaller atomic components (Container, Skeleton, Button)
 * following proper separation of concerns and single responsibility principles.
 * 
 * This demonstrates DRY principle through composition rather than consolidation.
 * 
 * @author QuietSpace UI Library
 * @version 5.0.0 - Atomic Composition
 */

import * as React from 'react';
import { PureComponent, forwardRef, ReactNode, RefObject, SyntheticEvent } from 'react';
import { css, cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../utils/types';
import type { BaseComponentProps } from '../../utils/types';
import Container from '../Container/Container';
import { Skeleton } from '../Skeleton/Skeleton';

/**
 * Image fit type for object-fit CSS property
 */
export type ImageFit = 'contain' | 'cover' | 'fill' | 'none' | 'scale-down';

/**
 * Composed Image component props interface
 */
export interface IComposedImageProps extends Omit<BaseComponentProps, 'ref' | 'onClick'> {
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

  /** Image load handler */
  onLoad?: (event: SyntheticEvent<HTMLImageElement>) => void;

  /** Image error handler */
  onError?: (event: SyntheticEvent<HTMLImageElement>) => void;

  /** Click handler */
  onClick?: (event: React.MouseEvent<HTMLImageElement>) => void;

  /** Theme object for token access (required) */
  theme: ThemeTokens;

  /** Ref for component */
  forwardedRef?: RefObject<HTMLImageElement>;
}

/**
 * Composed Image Component State
 */
interface IComposedImageState {
  /** Whether image has failed to load */
  hasError?: boolean;

  /** Whether image is currently loading */
  isLoading?: boolean;
}

/**
 * Composed Image Component - Forward Ref Wrapper
 */
const ComposedImage = forwardRef<HTMLImageElement, IComposedImageProps>(
  (props, ref) => {
    return <ComposedImageComponent {...props} forwardedRef={ref as RefObject<HTMLImageElement>} />;
  }
);

/**
 * Composed Image Component Class
 * 
 * Demonstrates atomic composition by using Container and Skeleton atoms
 * instead of implementing everything in one large component.
 */
class ComposedImageComponent extends PureComponent<IComposedImageProps, IComposedImageState> {
  static displayName = 'ComposedImage';

  static defaultProps: Partial<IComposedImageProps> = {
    src: '',
    alt: '',
    radius: '0',
    fit: 'cover',
    responsive: false,
    hover: false,
    isLoading: false,
    hasError: false,
    className: '',
    testId: 'composed-image'
  };

  private imageRef = React.createRef<HTMLImageElement>();

  constructor(props: IComposedImageProps) {
    super(props);

    this.state = {
      hasError: props.hasError || false,
      isLoading: !!props.src
    };
  }

  /**
   * Get theme tokens
   */
  private getTheme = (): ThemeTokens => {
    return this.props.theme || {} as ThemeTokens;
  };

  /**
   * Get container styles
   */
  private getContainerStyles = (): React.CSSProperties => {
    const { theme, width, height, radius = '0', responsive = false } = this.props;

    const radiusValue = typeof radius === 'number' ? `${radius}px` : radius;

    return {
      position: 'relative',
      display: 'inline-block',
      width: width ? (typeof width === 'number' ? `${width}px` : width) : 'auto',
      height: height ? (typeof height === 'number' ? `${height}px` : height) : 'auto',
      borderRadius: radiusValue,
      overflow: 'hidden',
      ...(responsive ? {
        maxWidth: '100%',
        height: 'auto'
      } : {})
    };
  };

  /**
   * Get image styles
   */
  private getImageStyles = (): string => {
    const { theme, fit = 'cover', hover = false } = this.props;
    const { hasError, isLoading } = this.state;

    return css`
      display: block;
      width: 100%;
      height: 100%;
      object-fit: ${fit};
      border-radius: inherit;
      transition: all ${theme.animation?.duration?.fast || '0.2s'} ${theme.animation?.easing?.ease || 'ease'};
      opacity: ${hasError ? 0.4 : isLoading ? 0.6 : 1};
      filter: ${hasError ? 'grayscale(100%)' : isLoading ? 'blur(1px)' : 'none'};
      
      ${hover ? css`
        &:hover {
          transform: scale(1.05);
          box-shadow: ${theme.shadows?.md || '0 4px 6px rgba(0, 0, 0, 0.1)'};
        }
      ` : ''}
      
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
   * Get loading overlay styles
   */
  private getLoadingOverlayStyles = (): string => {
    const theme = this.getTheme();

    return css`
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      background-color: ${theme.colors?.background?.secondary || '#f8f9fa'};
      color: ${theme.colors?.text?.secondary || '#666666'};
      font-size: ${theme.typography?.fontSize?.sm || '13px'};
      border-radius: inherit;
    `;
  };

  /**
   * Get error overlay styles
   */
  private getErrorOverlayStyles = (): string => {
    const theme = this.getTheme();

    return css`
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      background-color: ${theme.colors?.background?.secondary || '#f8f9fa'};
      color: ${theme.colors?.text?.secondary || '#666666'};
      font-size: ${theme.typography?.fontSize?.sm || '13px'};
      border-radius: inherit;
    `;
  };

  /**
   * Get placeholder styles
   */
  private getPlaceholderStyles = (): string => {
    const theme = this.getTheme();

    return css`
      display: flex;
      align-items: center;
      justify-content: center;
      background-color: ${theme.colors?.background?.tertiary || '#e9ecef'};
      color: ${theme.colors?.text?.secondary || '#666666'};
      font-size: ${theme.typography?.fontSize?.sm || '13px'};
      border-radius: inherit;
    `;
  };

  /**
   * Handle image load success
   */
  private handleLoad = (event: SyntheticEvent<HTMLImageElement>): void => {
    this.setState({ hasError: false, isLoading: false });
    this.props.onLoad?.(event);
  };

  /**
   * Handle image load error
   */
  private handleError = (event: SyntheticEvent<HTMLImageElement>): void => {
    this.setState({ hasError: true, isLoading: false });
    this.props.onError?.(event);
  };

  /**
   * Handle click
   */
  private handleClick = (event: React.MouseEvent<HTMLImageElement>): void => {
    this.props.onClick?.(event);
  };

  /**
   * Render loading placeholder
   */
  private renderLoadingPlaceholder = (): ReactNode => {
    const { placeholder } = this.props;

    if (placeholder) {
      return React.createElement('div', {
        className: this.getPlaceholderStyles()
      }, placeholder);
    }

    return React.createElement(Skeleton, {
      width: '100%',
      height: '200px',
      radius: typeof this.props.radius === 'number' ? `${this.props.radius}px` : this.props.radius,
      theme: this.props.theme
    });
  };

  /**
   * Render error fallback
   */
  private renderErrorFallback = (): ReactNode => {
    const { fallback } = this.props;

    if (fallback) {
      return React.createElement('div', {
        className: this.getErrorOverlayStyles()
      }, fallback);
    }

    return React.createElement('div', {
      className: this.getErrorOverlayStyles()
    }, '⚠️ Failed to load');
  };

  /**
   * Render component
   */
  public render(): ReactNode {
    const {
      src,
      alt = '',
      width,
      height,
      radius,
      fit,
      responsive = false,
      hover = false,
      className = '',
      testId = 'composed-image',
      forwardedRef,
      theme,
      placeholder,
      fallback,
      onLoad,
      onError,
      onClick,
      ...rest
    } = this.props;

    const { hasError, isLoading } = this.state;

    return React.createElement(Container, {
      ref: forwardedRef,
      className: cx('composed-image', className),
      testId: testId
    }, [
      // Loading overlay
      isLoading && !src && React.createElement('div', {
        className: this.getLoadingOverlayStyles()
      }, this.renderLoadingPlaceholder()),

      // Error overlay
      hasError && React.createElement('div', {
        className: this.getErrorOverlayStyles()
      }, this.renderErrorFallback()),

      // Actual image
      React.createElement('img', {
        ref: this.imageRef,
        src: src,
        alt: alt,
        className: this.getImageStyles(),
        onLoad: this.handleLoad,
        onError: this.handleError,
        onClick: this.handleClick,
        'data-testid': `${testId}-img`
      })
    ]);
  }
}

// Set display name for forwardRef wrapper
ComposedImage.displayName = 'ComposedImage';

export default ComposedImage;
export { ComposedImageComponent as Image };
