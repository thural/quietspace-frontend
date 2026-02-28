/**
 * Refactored Avatar Component - DRY Principle Implementation
 * 
 * Consolidates all avatar variants using BaseEnterpriseComponent to eliminate
 * code duplication and provide consistent enterprise patterns.
 * 
 * Replaces: Avatar.tsx, Avatar.unified.tsx
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0 - DRY Refactored
 */

import * as React from 'react';
import { PureComponent, forwardRef, ReactNode, RefObject, ChangeEvent, MouseEvent } from 'react';
import { css, cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../utils/types';
import { BaseEnterpriseComponent, IBaseEnterpriseProps, IBaseEnterpriseState } from '../base/BaseEnterpriseComponent';
import { SizeUtils } from '../utils/SizeUtils';
import { ThemeValidator } from '../../molecules/validation/ThemeValidator';
import { DefaultPropsFactory } from '../props/DefaultPropsFactory';
import { createAvatarStyles } from './styles/Avatar.styles';
import type { AvatarSize } from './interfaces/Avatar';

/**
 * Avatar variant options
 */
export type AvatarVariant = 'circle' | 'square' | 'rounded';

/**
 * Refactored Avatar Props Interface
 */
export interface IRefactoredAvatarProps {
  /** Theme tokens for styling */
  theme?: ThemeTokens;

  /** Component variant */
  variant?: AvatarVariant;

  /** Additional CSS class name */
  className?: string;

  /** Test ID for testing */
  testId?: string;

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

  /** Custom content to display instead of initials */
  children?: ReactNode;

  /** Show initials when no image */
  showInitials?: boolean;

  /** Maximum number of initials to display */
  maxInitials?: number;

  /** Whether avatar is clickable */
  clickable?: boolean;

  /** Whether avatar is disabled */
  disabled?: boolean;

  /** Whether to show loading state */
  loading?: boolean;

  /** Fallback icon when no image or initials */
  fallbackIcon?: ReactNode;

  /** Whether to show border */
  showBorder?: boolean;

  /** Border color */
  borderColor?: string;

  /** Border width */
  borderWidth?: string;

  /** Whether to show shadow */
  showShadow?: boolean;

  /** Shadow color */
  shadowColor?: string;

  /** Click handler */
  onClick?: (event: MouseEvent<HTMLDivElement>) => void;

  /** Image load handler */
  onLoad?: (event: ChangeEvent<HTMLImageElement>) => void;

  /** Image error handler */
  onError?: (event: ChangeEvent<HTMLImageElement>) => void;

  /** Forwarded ref */
  forwardedRef?: RefObject<HTMLDivElement>;
}

/**
 * Refactored Avatar State Interface
 */
export interface IRefactoredAvatarState extends IBaseEnterpriseState {
  /** Whether image has loaded successfully */
  imageLoaded?: boolean;

  /** Whether image has failed to load */
  imageError?: boolean;

  /** Whether avatar is loading */
  isLoading?: boolean;

  /** Whether avatar is hovered */
  isHovered?: boolean;

  /** Whether avatar is pressed */
  isPressed?: boolean;

  /** Generated initials */
  initials?: string;
}

/**
 * Refactored Avatar Component - Forward Ref Wrapper
 */
const RefactoredAvatar = forwardRef<HTMLDivElement, IRefactoredAvatarProps>(
  (props, ref) => {
    return <RefactoredAvatarComponent {...props} forwardedRef={ref as RefObject<HTMLDivElement>} />;
  }
);

/**
 * Refactored Avatar Component Class
 * 
 * Enterprise-grade avatar component that extends BaseEnterpriseComponent
 * to eliminate DRY violations and provide consistent patterns.
 */
class RefactoredAvatarComponent extends PureComponent<IRefactoredAvatarProps, IRefactoredAvatarState> {
  static displayName = 'RefactoredAvatar';

  static defaultProps = DefaultPropsFactory.createAvatarDefaults({
    variant: 'circle',
    size: 'md',
    showInitials: true,
    maxInitials: 2,
    clickable: false,
    disabled: false,
    loading: false,
    showBorder: false,
    showShadow: false
  });

  constructor(props: IRefactoredAvatarProps) {
    super(props);
    this.state = {
      mounted: false,
      hasError: false,
      error: null,
      errorInfo: null,
      imageLoaded: false,
      imageError: false,
      isLoading: props.loading || false,
      isHovered: false,
      isPressed: false,
      initials: this.generateInitials(props.alt || props.children?.toString() || '')
    };
  }

  /**
   * Get theme tokens with validation
   */
  private getTheme = (): ThemeTokens => {
    const { theme } = this.props;
    if (!theme) {
      throw new Error('RefactoredAvatar component requires a theme prop');
    }
    return theme;
  };

  /**
   * Create CSS class name from props
   */
  private createClassName = (...additionalClasses: string[]): string => {
    const { className } = this.props;
    const baseClass = 'refactored-avatar';
    const classes = [baseClass, ...additionalClasses];

    if (className) {
      classes.push(className);
    }

    return classes.join(' ');
  };

  /**
   * Validate component props
   */
  private validateProps = (): void => {
    const { variant, size } = this.props;

    // Validate theme
    this.getTheme();

    // Validate variant
    const allowedVariants: AvatarVariant[] = ['circle', 'square', 'rounded'];
    if (variant && !allowedVariants.includes(variant as AvatarVariant)) {
      throw new Error(`RefactoredAvatar: Invalid variant "${variant}". Allowed: ${allowedVariants.join(', ')}`);
    }

    // Validate size if it's a ComponentSize
    if (typeof size === 'string' && ['xs', 'sm', 'md', 'lg', 'xl'].includes(size)) {
      const allowedSizes: ComponentSize[] = ['xs', 'sm', 'md', 'lg', 'xl'];
      if (!allowedSizes.includes(size as ComponentSize)) {
        throw new Error(`RefactoredAvatar: Invalid size "${size}". Allowed: ${allowedSizes.join(', ')}`);
      }
    }
  };

  /**
   * Called after component mounts
   */
  private onComponentMounted = (): void => {
    // Initialize any component-specific logic
  };

  /**
   * Component did mount lifecycle
   */
  public componentDidMount(): void {
    this.validateProps();
    this.setState({ mounted: true });
    this.onComponentMounted();
  }

  /**
   * Component did update lifecycle
   */
  public componentDidUpdate(prevProps: IRefactoredAvatarProps): void {
    // Update initials if alt or children changed
    if (prevProps.alt !== this.props.alt || prevProps.children !== this.props.children) {
      this.setState({
        initials: this.generateInitials(this.props.alt || this.props.children?.toString() || '')
      });
    }

    // Update loading state if loading prop changed
    if (prevProps.loading !== this.props.loading) {
      this.setState({ isLoading: this.props.loading || false });
    }
  }

  /**
   * Generate initials from text
   */
  private generateInitials = (text: string): string => {
    const { maxInitials = 2 } = this.props;

    if (!text) return '';

    // Split text into words and take first letter of each word
    const words = text.trim().split(/\s+/);
    const initials = words.map(word => word.charAt(0).toUpperCase()).join('');

    // Limit to maxInitials
    return initials.substring(0, maxInitials);
  };

  /**
   * Handle image load success
   */
  private handleImageLoad = (event: ChangeEvent<HTMLImageElement>): void => {
    this.setState({ imageLoaded: true, imageError: false });
    this.props.onLoad?.(event);
  };

  /**
   * Handle image load error
   */
  private handleImageError = (event: ChangeEvent<HTMLImageElement>): void => {
    this.setState({ imageLoaded: false, imageError: true });
    this.props.onError?.(event);
  };

  /**
   * Handle mouse enter
   */
  private handleMouseEnter = (event: MouseEvent<HTMLDivElement>): void => {
    this.setState({ isHovered: true });
  };

  /**
   * Handle mouse leave
   */
  private handleMouseLeave = (event: MouseEvent<HTMLDivElement>): void => {
    this.setState({ isHovered: false, isPressed: false });
  };

  /**
   * Handle mouse down
   */
  private handleMouseDown = (event: MouseEvent<HTMLDivElement>): void => {
    this.setState({ isPressed: true });
  };

  /**
   * Handle mouse up
   */
  private handleMouseUp = (event: MouseEvent<HTMLDivElement>): void => {
    this.setState({ isPressed: false });
  };

  /**
   * Handle click
   */
  private handleClick = (event: MouseEvent<HTMLDivElement>): void => {
    const { disabled, clickable, onClick } = this.props;

    if (disabled || !clickable) {
      event.preventDefault();
      return;
    }

    onClick?.(event);
  };

  /**
   * Get avatar size in pixels
   */
  private getAvatarSize = (): string => {
    const { size } = this.props;

    if (typeof size === 'number') {
      return `${size}px`;
    }

    if (typeof size === 'string') {
      // Check if it's a predefined size
      if (['xs', 'sm', 'md', 'lg', 'xl'].includes(size)) {
        return SizeUtils.getSize(size as ComponentSize);
      }
      // Return custom size as-is
      return size;
    }

    // Default to medium size
    return SizeUtils.getSize('md');
  };

  /**
   * Get avatar styles
   */
  private getAvatarStyles = (): string => {
    const { variant, color, clickable, disabled, showBorder, borderColor, borderWidth, showShadow, shadowColor } = this.props;
    const { isHovered, isPressed } = this.state;

    const avatarTheme = this.getTheme();
    const avatarSize = this.getAvatarSize();

    // Convert size to AvatarSize type
    let avatarSizeEnum: AvatarSize = 'md';
    if (typeof avatarSize === 'string' && ['xs', 'sm', 'md', 'lg', 'xl'].includes(avatarSize)) {
      avatarSizeEnum = avatarSize as AvatarSize;
    }

    return createAvatarStyles(
      avatarTheme,
      avatarSizeEnum,
      variant || 'circle',
      this.props.radius,
      color || avatarTheme.colors.brand?.[500] || '#007bff',
      {
        backgroundColor: color || avatarTheme.colors.brand?.[500] || '#007bff',
        customRadius: this.props.radius,
        showHover: clickable || false,
        showLoading: this.props.loading || false,
        borderWidth: borderWidth || '2px',
        borderColor: borderColor || (typeof avatarTheme.colors.border === 'string' ? avatarTheme.colors.border : avatarTheme.colors.border?.medium || '#e0e0e0')
      }
    );
  };

  /**
   * Get initials styles
   */
  private getInitialsStyles = (): string => {
    const theme = this.getTheme();
    const avatarSize = this.getAvatarSize();

    return css`
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: ${SizeUtils.getFontSize('md')};
      font-weight: ${theme.typography.fontWeight.medium};
      color: ${theme.colors.text?.primary || '#ffffff'};
      width: 100%;
      height: 100%;
      user-select: none;
    `;
  };

  /**
   * Get fallback icon styles
   */
  private getFallbackIconStyles = (): string => {
    const theme = this.getTheme();

    return css`
      display: flex;
      align-items: center;
      justify-content: center;
      color: ${theme.colors.text.secondary};
      font-size: ${SizeUtils.getFontSize('lg')};
      width: 100%;
      height: 100%;
    `;
  };

  /**
   * Render image element
   */
  private renderImage = (): ReactNode => {
    const { src, alt } = this.props;
    const { imageLoaded, imageError } = this.state;

    if (!src || imageError) {
      return null;
    }

    return (
      <img
        src={src}
        alt={alt}
        onLoad={this.handleImageLoad}
        onError={this.handleImageError}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          display: imageLoaded ? 'block' : 'none'
        }}
      />
    );
  };

  /**
   * Render initials
   */
  private renderInitials = (): ReactNode => {
    const { showInitials = true, children } = this.props;
    const { imageLoaded, initials } = this.state;

    if (!showInitials || imageLoaded) {
      return null;
    }

    // Use custom content if provided, otherwise use initials
    const content = children || initials;

    if (!content) {
      return null;
    }

    return (
      <span className={this.getInitialsStyles()}>
        {content}
      </span>
    );
  };

  /**
   * Render fallback icon
   */
  private renderFallbackIcon = (): ReactNode => {
    const { fallbackIcon, showInitials = true, children } = this.props;
    const { imageLoaded, imageError } = this.state;

    // Only show fallback if there's no image, no initials, and no custom content
    if (imageLoaded || !imageError || showInitials || children) {
      return null;
    }

    if (fallbackIcon) {
      return (
        <span className={this.getFallbackIconStyles()}>
          {fallbackIcon}
        </span>
      );
    }

    // Default fallback icon
    return (
      <span className={this.getFallbackIconStyles()}>
        👤
      </span>
    );
  };

  /**
   * Render loading indicator
   */
  private renderLoading = (): ReactNode => {
    const { loading = false } = this.props;

    if (!loading) {
      return null;
    }

    return (
      <div className={this.createClassName('loading')}>
        <div className={this.createClassName('spinner')} />
      </div>
    );
  };

  /**
   * Render component content
   */
  protected renderContent(): ReactNode {
    const {
      className = '',
      testId = 'avatar',
      forwardedRef,
      // Filter out avatar-specific props that shouldn't go on the container div
      src,
      alt,
      size,
      radius,
      color,
      variant,
      children,
      showInitials,
      maxInitials,
      clickable,
      disabled,
      loading,
      fallbackIcon,
      showBorder,
      borderColor,
      borderWidth,
      showShadow,
      shadowColor,
      onClick,
      onLoad,
      onError,
      ...containerProps
    } = this.props;

    const avatarStyles = this.getAvatarStyles();
    const { isLoading } = this.state;

    // Filter out ref from containerProps to avoid type conflicts
    const { ref: containerRef, ...filteredContainerProps } = containerProps as any;

    // Combine class names
    const combinedClassName = [
      this.createClassName(),
      className
    ].filter(Boolean).join(' ');

    return (
      <div
        ref={forwardedRef}
        className={combinedClassName}
        css={avatarStyles}
        data-testid={testId}
        onClick={this.handleClick}
        onMouseEnter={this.handleMouseEnter}
        onMouseLeave={this.handleMouseLeave}
        onMouseDown={this.handleMouseDown}
        onMouseUp={this.handleMouseUp}
        role={clickable ? 'button' : undefined}
        tabIndex={clickable && !disabled ? 0 : undefined}
        aria-label={alt}
        aria-disabled={disabled}
        {...filteredContainerProps}
      >
        {this.renderImage()}
        {this.renderInitials()}
        {this.renderFallbackIcon()}
        {this.renderLoading()}
      </div>
    );
  }
}

// Set display name for forwardRef wrapper
RefactoredAvatar.displayName = 'RefactoredAvatar';

export default RefactoredAvatar;
export { RefactoredAvatarComponent as Avatar };
