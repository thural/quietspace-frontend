/**
 * PhotoDisplay Component
 * 
 * Enterprise photo display component with loading states, error handling,
 * and various display modes. Follows atomic design principles.
 */

import React from 'react';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * PhotoDisplay component props
 */
export interface IPhotoDisplayProps {
  /** Photo URL */
  src?: string;
  /** Alt text */
  alt?: string;
  /** Display mode */
  mode?: 'cover' | 'contain' | 'fill';
  /** Shape */
  shape?: 'square' | 'circle' | 'rounded';
  /** Size */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full';
  /** Loading state */
  loading?: boolean;
  /** Error state */
  error?: boolean;
  /** Click handler */
  onClick?: () => void;
  /** Additional CSS class */
  className?: string;
  /** Theme object */
  theme?: ThemeTokens;
}

/**
 * PhotoDisplay component state
 */
export interface IPhotoDisplayState {
  imageLoaded: boolean;
  imageError: boolean;
}

/**
 * PhotoDisplay Component
 */
export class PhotoDisplay extends React.Component<IPhotoDisplayProps, IPhotoDisplayState> {
  constructor(props: IPhotoDisplayProps) {
    super(props);
    this.state = {
      imageLoaded: false,
      imageError: false
    };
  }

  /**
   * Handle image load
   */
  handleImageLoad = () => {
    this.setState({
      imageLoaded: true,
      imageError: false
    });
  };

  /**
   * Handle image error
   */
  handleImageError = () => {
    this.setState({
      imageLoaded: false,
      imageError: true
    });
  };

  /**
   * Get size dimensions
   */
  getSizeDimensions = (size?: string): { width: string; height: string } => {
    const theme = this.props.theme || {};

    const sizeMap: Record<string, { width: string; height: string }> = {
      xs: { width: '24px', height: '24px' },
      sm: { width: '32px', height: '32px' },
      md: { width: '48px', height: '48px' },
      lg: { width: '64px', height: '64px' },
      xl: { width: '96px', height: '96px' },
      full: { width: '100%', height: '100%' }
    };

    return sizeMap[size || 'md'] || sizeMap.md;
  };

  /**
   * Get border radius
   */
  getBorderRadius = (shape?: string): string => {
    const { theme } = this.props;
    if (!theme) {
      throw new Error('PhotoDisplay component requires a theme prop');
    }

    switch (shape) {
      case 'circle':
        return '50%';
      case 'rounded':
        return theme.radius.lg;
      case 'square':
      default:
        return theme.radius.sm;
    }
  };

  /**
   * Render component
   */
  render() {
    const {
      src,
      alt,
      mode = 'cover',
      shape = 'square',
      size = 'md',
      loading = false,
      error = false,
      onClick,
      className,
      theme
    } = this.props;

    const { imageLoaded, imageError } = this.state;
    if (!theme) {
      throw new Error('PhotoDisplay component requires a theme prop');
    }

    const dimensions = this.getSizeDimensions(size);
    const borderRadius = this.getBorderRadius(shape);

    // Container styles
    const containerStyles = css`
      position: relative;
      display: inline-block;
      overflow: hidden;
      width: ${dimensions.width};
      height: ${dimensions.height};
      border-radius: ${borderRadius};
      background: ${theme.colors.background.secondary};
      box-shadow: ${theme.shadows.sm};
      cursor: ${onClick ? 'pointer' : 'default'};
      transition: all 0.2s ease;
      
      &:hover {
        box-shadow: ${theme.shadows.md};
        transform: scale(1.02);
      }
      
      &:focus {
        outline: 2px solid ${theme.colors.brand[500]};
        outline-offset: 2px;
      }
    `;

    // Image styles
    const imageStyles = css`
      width: 100%;
      height: 100%;
      object-fit: ${mode};
      border-radius: ${borderRadius};
      opacity: ${imageLoaded ? 1 : 0};
      transition: opacity 0.3s ease;
    `;

    // Loading styles
    const loadingStyles = css`
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 20px;
      height: 20px;
      border: 2px solid ${theme.colors.border.medium};
      border-top: 2px solid ${theme.colors.brand[500]};
      border-radius: 50%;
      animation: spin 1s linear infinite;
    `;

    // Error styles
    const errorStyles = css`
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      color: ${theme.colors.text.secondary};
      font-size: 12px;
      text-align: center;
    `;

    // Error icon styles
    const errorIconStyles = css`
      width: 24px;
      height: 24px;
      margin-bottom: 4px;
      opacity: 0.5;
    `;

    // Animation keyframes
    const animationStyles = css`
      @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
      }
    `;

    const isLoading = loading || (!imageLoaded && !imageError && src);
    const hasError = error || imageError;

    return (
      <>
        {animationStyles}
        <div
          className={className}
          css={containerStyles}
          onClick={onClick}
          tabIndex={onClick ? 0 : -1}
        >
          {src && !hasError && (
            <img
              src={src}
              alt={alt}
              css={imageStyles}
              onLoad={this.handleImageLoad}
              onError={this.handleImageError}
            />
          )}

          {isLoading && (
            <div css={loadingStyles} />
          )}

          {hasError && (
            <div css={errorStyles}>
              <div css={errorIconStyles}>⚠️</div>
              <div>Failed to load</div>
            </div>
          )}
        </div>
      </>
    );
  }
}

export default PhotoDisplay;
