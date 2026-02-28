/**
 * Unified Avatar Component - Consolidated Implementation
 * 
 * Consolidates all avatar implementations into a single enterprise-grade
 * class-based component with comprehensive features and theme integration.
 * 
 * Features consolidated from:
 * - Avatar.tsx (atoms/Avatar) - Main unified implementation
 * - Avatar.tsx (components/display/Avatar) - Display implementation
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Consolidated
 */

import * as React from 'react';
import { PureComponent, forwardRef, ReactNode, RefObject } from 'react';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../utils/types';
import type { BaseComponentProps } from '../../utils/types';

/**
 * Avatar variant type for visual styling
 */
export type AvatarVariant = 'circle' | 'square' | 'rounded';

/**
 * Enhanced Avatar component props interface
 * Consolidated from all implementations
 */
export interface IAvatarProps extends Omit<BaseComponentProps, 'ref' | 'id' | 'onClick'> {
  /** Image source URL */
  src?: string;

  /** Alt text for accessibility */
  alt?: string;

  /** Avatar size */
  size?: ComponentSize | string | number;

  /** Border radius override */
  radius?: string;

  /** Custom background color */
  color?: string;

  /** Avatar variant for shape */
  variant?: AvatarVariant;

  /** Custom content to display instead of initials */
  children?: ReactNode;

  /** Ref for component */
  ref?: RefObject<HTMLDivElement>;

  /** ID for component */
  id?: string;

  /** Show initials when no image */
  showInitials?: boolean;

  /** Maximum number of initials to show */
  maxInitials?: number;

  /** Custom initials to display */
  initials?: string;

  /** Whether avatar is clickable */
  clickable?: boolean;

  /** Whether avatar is disabled */
  disabled?: boolean;

  /** Error state override */
  hasError?: boolean;

  /** Loading state */
  loading?: boolean;

  /** Custom aria label */
  ariaLabel?: string;

  /** Theme object for token access (required) */
  theme: ThemeTokens;

  /** Image load callback */
  onLoad?: (event: React.SyntheticEvent<HTMLImageElement>) => void;

  /** Image error callback */
  onError?: (event: React.SyntheticEvent<HTMLImageElement>) => void;

  /** Click handler */
  onClick?: (event: React.MouseEvent<HTMLDivElement>) => void;

  /** Focus handler */
  onFocus?: (event: React.FocusEvent<HTMLDivElement>) => void;

  /** Blur handler */
  onBlur?: (event: React.FocusEvent<HTMLDivElement>) => void;

  /** Key down handler */
  onKeyDown?: (event: React.KeyboardEvent<HTMLDivElement>) => void;
}

/**
 * Avatar component state interface
 */
export interface IAvatarState {
  /** Whether image has failed to load */
  hasError?: boolean;

  /** Whether image is currently loading */
  isLoading?: boolean;

  /** Error details if any */
  error?: Error | null;
}

/**
 * Unified Avatar Component - Forward Ref Wrapper
 */
const UnifiedAvatar = React.forwardRef<HTMLDivElement, IAvatarProps>(
  (
    {
      src,
      alt,
      size = 'md',
      variant = 'circle',
      radius,
      color,
      children,
      className = '',
      testId = 'avatar',
      showInitials = true,
      maxInitials = 2,
      initials,
      clickable = false,
      disabled = false,
      hasError = false,
      loading = false,
      ariaLabel,
      onClick,
      onFocus,
      onBlur,
      onKeyDown,
      onLoad,
      onError,
      theme,
      ...rest
    },
    ref
  ) => {
    return (
      <AvatarComponent
        ref={ref as any}
        src={src}
        alt={alt}
        size={size}
        variant={variant as any}
        radius={radius}
        color={color}
        showInitials={showInitials}
        maxInitials={maxInitials}
        initials={initials}
        clickable={clickable}
        disabled={disabled}
        hasError={hasError}
        loading={loading}
        ariaLabel={ariaLabel}
        className={className}
        testId={testId}
        onClick={onClick}
        onFocus={onFocus}
        onBlur={onBlur}
        onKeyDown={onKeyDown}
        onLoad={onLoad}
        onError={onError}
        theme={theme}
        {...rest}
      >
        {children}
      </AvatarComponent>
    );
  }
);

/**
 * Unified Avatar Component Class
 * 
 * Enterprise-grade avatar component that consolidates all features
 * from multiple implementations with comprehensive state management.
 */
class AvatarComponent extends PureComponent<IAvatarProps, IAvatarState> {
  static displayName = 'Avatar';

  static defaultProps: Partial<IAvatarProps> = {
    variant: 'circle',
    size: 'md',
    showInitials: true,
    maxInitials: 2,
    clickable: false,
    disabled: false,
    className: '',
    testId: 'avatar'
  };

  constructor(props: IAvatarProps) {
    super(props);
    this.state = {
      hasError: false,
      isLoading: false,
      error: null
    };
  }

  /**
   * Component did mount lifecycle with validation
   */
  componentDidMount(): void {
    this.validateProps();
    if (this.props.src) {
      this.setState({ isLoading: true });
    }
  }

  /**
   * Validates component props
   * @throws {Error} When required props are missing
   */
  private validateProps = (): void => {
    const { theme } = this.props;
    if (!theme) {
      throw new Error('Avatar component requires a theme prop for enterprise consistency');
    }
  };

  /**
   * Gets the theme for styling with validation
   * @returns {ThemeTokens} Theme tokens object
   */
  private getTheme = (): ThemeTokens => {
    const { theme } = this.props;
    if (!theme) {
      throw new Error('Avatar component requires a theme prop');
    }
    return theme;
  };

  /**
   * Gets size value from various input types
   * @param {ThemeTokens} theme - Theme tokens
   * @param {ComponentSize | string | number} size - Size input
   * @returns {string} Size in pixels
   */
  private getSize = (theme: ThemeTokens, size?: ComponentSize | string | number): string => {
    if (typeof size === 'number') return `${size}px`;
    if (typeof size === 'string') {
      const sizeMap: Record<string, string> = {
        xs: '24px',
        sm: '32px',
        md: '40px',
        lg: '48px',
        xl: '64px'
      };
      return sizeMap[size] || sizeMap.md;
    }
    return theme.spacing.md;
  };

  /**
   * Gets border radius based on variant and custom radius
   * @param {ThemeTokens} theme - Theme tokens
   * @param {AvatarVariant} variant - Avatar variant
   * @param {string} customRadius - Custom radius override
   * @returns {string} Border radius value
   */
  private getRadius = (theme: ThemeTokens, variant?: AvatarVariant, customRadius?: string): string => {
    if (customRadius) {
      return theme.radius[customRadius as keyof typeof theme.radius] || theme.radius.md;
    }

    const radiusMap: Record<AvatarVariant, keyof typeof theme.radius> = {
      circle: 'round',
      square: 'none',
      rounded: 'md'
    };

    return theme.radius[radiusMap[variant || 'circle']] || theme.radius.round;
  };

  /**
   * Gets initials from text with configurable maximum
   * @param {string} text - Text to extract initials from
   * @returns {string} Initials string
   */
  private getInitials = (text?: string): string => {
    if (!text) return '';

    const { maxInitials = 2, initials } = this.props;

    // Use custom initials if provided
    if (initials) return initials.slice(0, maxInitials);

    const words = text.trim().split(/\s+/);
    if (words.length === 1) {
      return words[0]?.charAt(0).toUpperCase() || '';
    }

    return words
      .slice(0, maxInitials)
      .map(word => word?.charAt(0).toUpperCase() || '')
      .join('');
  };

  /**
   * Handles image load success
   * @param {React.SyntheticEvent<HTMLImageElement>} event - Load event
   */
  private handleImageLoad = (event: React.SyntheticEvent<HTMLImageElement>): void => {
    this.setState({ hasError: false, isLoading: false });
    this.props.onLoad?.(event);
  };

  /**
   * Handles image load error
   * @param {React.SyntheticEvent<HTMLImageElement>} event - Error event
   */
  private handleImageError = (event: React.SyntheticEvent<HTMLImageElement>): void => {
    this.setState({ hasError: true, isLoading: false, error: new Error('Failed to load image') });
    this.props.onError?.(event);
  };

  /**
   * Handles click events
   * @param {React.MouseEvent<HTMLDivElement>} event - Click event
   */
  private handleClick = (event: React.MouseEvent<HTMLDivElement>): void => {
    const { disabled, clickable, onClick } = this.props;

    if (disabled || !clickable) {
      event.preventDefault();
      return;
    }

    onClick?.(event);
  };

  /**
   * Handles focus events
   * @param {React.FocusEvent<HTMLDivElement>} event - Focus event
   */
  private handleFocus = (event: React.FocusEvent<HTMLDivElement>): void => {
    this.props.onFocus?.(event);
  };

  /**
   * Handles blur events
   * @param {React.FocusEvent<HTMLDivElement>} event - Blur event
   */
  private handleBlur = (event: React.FocusEvent<HTMLDivElement>): void => {
    this.props.onBlur?.(event);
  };

  /**
   * Handles keyboard events
   * @param {React.KeyboardEvent<HTMLDivElement>} event - Keyboard event
   */
  private handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>): void => {
    const { clickable, onClick } = this.props;

    if (clickable && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault();
      onClick?.(event as any);
    }

    this.props.onKeyDown?.(event);
  };

  /**
   * Creates avatar styles using theme tokens
   * @param {ThemeTokens} theme - Theme tokens
   * @param {string} size - Avatar size
   * @param {string} radius - Border radius
   * @param {string} color - Background color
   * @returns {string} CSS styles
   */
  private createAvatarStyles = (theme: ThemeTokens, size: string, radius: string, color?: string): string => {
    const backgroundColor = color || theme.colors.brand[500];

    return css`
      display: flex;
      align-items: center;
      justify-content: center;
      width: ${size};
      height: ${size};
      border-radius: ${radius};
      background-color: ${backgroundColor};
      color: ${theme.colors.text.inverse};
      font-weight: ${theme.typography.fontWeight.medium};
      font-size: calc(${size} * 0.4);
      font-family: ${(theme.typography.fontFamily.sans as string[]).join(', ')};
      overflow: hidden;
      position: relative;
      transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
      
      &:hover:not(:disabled) {
        transform: scale(1.05);
        box-shadow: ${theme.shadows.md};
      }
      
      &:disabled {
        opacity: 0.6;
        cursor: not-allowed;
      }
      
      &:focus-visible {
        outline: 2px solid ${theme.colors.brand[300]};
        outline-offset: 2px;
      }
    `;
  };

  /**
   * Creates image styles
   * @param {string} radius - Border radius
   * @param {ThemeTokens} theme - Theme tokens
   * @returns {string} CSS styles
   */
  private createImageStyles = (radius: string, theme: ThemeTokens): string => {
    return css`
      width: 100%;
      height: 100%;
      object-fit: cover;
      border-radius: ${radius};
      transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
    `;
  };

  /**
   * Creates placeholder styles
   * @param {string} color - Background color
   * @param {ThemeTokens} theme - Theme tokens
   * @returns {string} CSS styles
   */
  private createPlaceholderStyles = (color: string, theme: ThemeTokens): string => {
    return css`
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      background-color: ${color};
      color: ${theme.colors.text.inverse};
      font-weight: ${theme.typography.fontWeight.medium};
      text-transform: uppercase;
      font-family: ${(theme.typography.fontFamily.sans as string[]).join(', ')};
    `;
  };

  /**
   * Renders image component with error handling
   * @param {string} src - Image source
   * @param {string} alt - Alt text
   * @param {string} radius - Border radius
   * @param {ThemeTokens} theme - Theme tokens
   * @returns {React.ReactNode} Image element
   */
  private renderImage = (src: string, alt: string, radius: string, theme: ThemeTokens): React.ReactNode => {
    const imageStyles = this.createImageStyles(radius, theme);

    return (
      <img
        className={imageStyles}
        src={src}
        alt={alt}
        onLoad={this.handleImageLoad}
        onError={this.handleImageError}
      />
    );
  };

  /**
   * Renders placeholder component with initials or custom content
   * @param {ThemeTokens} theme - Theme tokens
   * @param {string} color - Background color
   * @param {ReactNode} children - Custom content
   * @returns {React.ReactNode} Placeholder element
   */
  private renderPlaceholder = (theme: ThemeTokens, color: string, children?: ReactNode): React.ReactNode => {
    const placeholderStyles = this.createPlaceholderStyles(color, theme);
    const { showInitials } = this.props;
    const placeholderContent = children || (showInitials ? this.getInitials(this.props.alt) : '?');

    return (
      <div className={placeholderStyles}>
        {placeholderContent}
      </div>
    );
  };

  /**
   * Renders loading state
   * @returns {React.ReactNode} Loading indicator
   */
  private renderLoading = (): React.ReactNode => {
    const loadingStyles = css`
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 20px;
      height: 20px;
      border: 2px solid transparent;
      border-top-color: currentColor;
      border-radius: 50%;
      animation: spin 0.6s linear infinite;
      
      @keyframes spin {
        to {
          transform: translate(-50%, -50%) rotate(360deg);
        }
      }
    `;

    return (
      <div
        className={loadingStyles}
        aria-label="Loading avatar"
      >
        <span className="sr-only">Loading...</span>
      </div>
    );
  };

  /**
   * Renders error state
   * @returns {React.ReactNode} Error indicator
   */
  private renderError = (): React.ReactNode => {
    const errorStyles = css`
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      color: currentColor;
      font-size: 1.2em;
    `;

    return (
      <div
        className={errorStyles}
        aria-label="Avatar failed to load"
      >
        <span className="sr-only">Error</span>
        ⚠️
      </div>
    );
  };

  /**
   * Main render method
   * @returns {React.ReactNode} Rendered avatar element
   */
  render(): React.ReactNode {
    const {
      src,
      alt,
      size = 'md',
      variant = 'circle',
      radius,
      color,
      children,
      className = '',
      testId = 'avatar',
      clickable = false,
      disabled = false,
      hasError: propHasError = false,
      loading = false,
      showInitials = true,
      ariaLabel,
      onClick,
      onFocus,
      onBlur,
      onKeyDown,
      theme,
      ...rest
    } = this.props;

    const { hasError: stateHasError, isLoading } = this.state;
    const hasError = propHasError || stateHasError;

    // Get theme (with fallback)
    const avatarTheme = this.getTheme();

    // Generate styles
    const finalSize = this.getSize(avatarTheme, size);
    const finalRadius = this.getRadius(avatarTheme, variant, radius);
    const backgroundColor = color || avatarTheme.colors.brand[500];

    const avatarStyles = this.createAvatarStyles(avatarTheme, finalSize, finalRadius, backgroundColor);

    // Determine what to render
    const shouldShowImage = src && !hasError;
    const shouldShowPlaceholder = !src || hasError;
    const shouldShowLoading = isLoading;
    const shouldShowError = hasError && !children;

    // Generate accessibility attributes
    const accessibilityProps = {
      'aria-label': ariaLabel || (alt ? `Avatar for ${alt}` : 'User avatar'),
      'aria-disabled': disabled,
      'aria-busy': loading,
      role: clickable ? 'button' : 'img',
      tabIndex: clickable && !disabled ? 0 : undefined
    };

    // Combine class names
    const combinedClassName = [
      avatarStyles,
      className,
      shouldShowLoading && 'avatar-loading',
      shouldShowError && 'avatar-error'
    ].filter(Boolean).join(' ');

    return (
      <div
        className={combinedClassName}
        data-testid={testId}
        onClick={this.handleClick}
        onFocus={this.handleFocus}
        onBlur={this.handleBlur}
        onKeyDown={this.handleKeyDown}
        {...accessibilityProps}
        {...rest}
      >
        {shouldShowLoading ? (
          this.renderLoading()
        ) : shouldShowError ? (
          this.renderError()
        ) : shouldShowImage ? (
          this.renderImage(src, alt || '', finalRadius, avatarTheme)
        ) : (
          this.renderPlaceholder(avatarTheme, backgroundColor, children)
        )}
      </div>
    );
  }
}

// Set display names for debugging
UnifiedAvatar.displayName = 'Avatar';
AvatarComponent.displayName = 'Avatar';

export default UnifiedAvatar;
export { UnifiedAvatar as Avatar };
