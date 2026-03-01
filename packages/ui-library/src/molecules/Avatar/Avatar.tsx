/** @jsx jsx */
/** @jsxFrag */
import { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { IAvatarProps, IAvatarState } from './interfaces/IAvatar';
import {
  createAvatarStyles,
  createStatusStyles,
  createBadgeStyles,
  createResponsiveStyles
} from './styles/Avatar.styles';

/**
 * Avatar Component
 * 
 * Enterprise-grade avatar component with theme integration
 * and responsive design. Follows class-based architecture
 * with proper error boundaries and lifecycle management.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */
class Avatar extends PureComponent<IAvatarProps, IAvatarState> {
  static defaultProps: Partial<IAvatarProps> = {
    size: 'md',
    shape: 'circle',
    border: false,
    shadow: false,
    clickable: false,
    loading: false,
    lazy: false,
    loadingStrategy: 'eager'
  };

  constructor(props: IAvatarProps) {
    super(props);
    
    this.state = {
      isLoaded: false,
      hasError: false,
      isLoading: props.loading || false,
      isHovered: false,
      isFocused: false
    };
  }

  /**
   * Component did update - handle prop changes
   */
  public override componentDidUpdate(prevProps: IAvatarProps): void {
    if (prevProps.src !== this.props.src) {
      this.setState({
        isLoaded: false,
        hasError: false
      });
    }

    if (prevProps.loading !== this.props.loading) {
      this.setState({ isLoading: this.props.loading || false });
    }
  }

  /**
   * Handle image load
   */
  private handleImageLoad = (event: React.SyntheticEvent<HTMLImageElement>): void => {
    this.setState({ 
      isLoaded: true,
      hasError: false,
      isLoading: false
    });

    if (this.props.onLoad) {
      this.props.onLoad(event);
    }
  };

  /**
   * Handle image error
   */
  private handleImageError = (event: React.SyntheticEvent<HTMLImageElement>): void => {
    this.setState({ 
      isLoaded: false,
      hasError: true,
      isLoading: false
    });

    if (this.props.onError) {
      this.props.onError(event);
    }
  };

  /**
   * Handle avatar click
   */
  private handleClick = (event: React.MouseEvent<HTMLDivElement>): void => {
    if (this.props.onClick) {
      this.props.onClick(event);
    }
  };

  /**
   * Handle mouse enter
   */
  private handleMouseEnter = (): void => {
    this.setState({ isHovered: true });
  };

  /**
   * Handle mouse leave
   */
  private handleMouseLeave = (): void => {
    this.setState({ isHovered: false });
  };

  /**
   * Handle focus
   */
  private handleFocus = (): void => {
    this.setState({ isFocused: true });
  };

  /**
   * Handle blur
   */
  private handleBlur = (): void => {
    this.setState({ isFocused: false });
  };

  /**
   * Generate fallback initials
   */
  private generateFallback = (): string => {
    const { fallback } = this.props;
    
    if (fallback) {
      return fallback
        .split(' ')
        .map(word => word.charAt(0).toUpperCase())
        .slice(0, 2)
        .join('');
    }
    
    return '?';
  };

  /**
   * Render error state
   */
  private renderError = (error: Error): ReactNode => {
    const { theme } = this.props;

    return (
      <div className={css`
        padding: ${theme.spacing.lg};
        background: ${theme.colors.semantic.error};
        color: ${theme.colors.text.inverse};
        border-radius: ${theme.radius.md};
        text-align: center;
      `}>
        <div className={css`
          font-size: ${theme.typography.fontSize.lg};
          font-weight: ${theme.typography.fontWeight.semibold};
          margin-bottom: ${theme.spacing.sm};
        `}>
          🚨 Avatar Error
        </div>
        
        <p className={css`
          font-size: ${theme.typography.fontSize.base};
          margin: 0 0 ${theme.spacing.md} 0;
        `}>
          {error.message}
        </p>
        
        <button
          onClick={() => window.location.reload()}
          className={css`
            padding: ${theme.spacing.sm} ${theme.spacing.md};
            background: ${theme.colors.brand[500]};
            color: ${theme.colors.text.inverse};
            border: none;
            border-radius: ${theme.radius.sm};
            font-size: ${theme.typography.fontSize.sm};
            cursor: pointer;
            transition: all 0.2s ease;
            
            &:hover {
              background: ${theme.colors.brand[600]};
            }
          `}
        >
          🔄 Reload
        </button>
      </div>
    );
  };

  public override render(): ReactNode {
    const {
      theme,
      size = 'md',
      shape = 'circle',
      src,
      alt,
      fallback,
      fallbackIcon,
      backgroundColor,
      textColor,
      border = false,
      shadow = false,
      clickable = false,
      status,
      statusPosition = 'bottom-right',
      badge,
      badgeVariant = 'primary',
      badgePosition = 'top-right',
      className,
      testId,
      width,
      height,
      id,
      title,
      ariaLabel,
      loading = false,
      lazy = false,
      loadingStrategy = 'eager',
      sizes,
      srcset
    } = this.props;

    const { isLoaded, hasError, isLoading, isHovered, isFocused } = this.state;

    const avatarStyles = createAvatarStyles(theme, {
      size,
      shape,
      border,
      shadow,
      clickable,
      loading: loading || isLoading
    });
    const statusStyles = status ? createStatusStyles(theme, statusPosition) : '';
    const badgeStyles = badge ? createBadgeStyles(theme, badgePosition, badgeVariant) : '';
    const responsiveStyles = createResponsiveStyles(theme);

    const showImage = src && !hasError && (isLoaded || !loading);
    const showFallback = !src || hasError || (!isLoaded && !loading);
    const showIcon = fallbackIcon && showFallback;
    const showText = !showIcon && showFallback;
    const showStatus = status && !isLoading;
    const showBadge = badge && !isLoading;

    return (
      <div
        id={id}
        className={css`
          ${avatarStyles}
          ${responsiveStyles}
          ${className || ''}
          ${isHovered ? 'hovered' : ''}
          ${isFocused ? 'focused' : ''}
        `}
        data-testid={testId}
        title={title}
        aria-label={ariaLabel}
        onClick={clickable ? this.handleClick : undefined}
        onMouseEnter={clickable ? this.handleMouseEnter : undefined}
        onMouseLeave={clickable ? this.handleMouseLeave : undefined}
        onFocus={clickable ? this.handleFocus : undefined}
        onBlur={clickable ? this.handleBlur : undefined}
        tabIndex={clickable ? 0 : undefined}
        role={clickable ? 'button' : undefined}
        style={{
          width,
          height,
          backgroundColor: backgroundColor || undefined,
          color: textColor || undefined
        }}
      >
        {showImage && (
          <img
            className="avatar-image"
            src={src}
            alt={alt || 'Avatar'}
            loading={lazy ? 'lazy' : loadingStrategy}
            sizes={sizes}
            srcSet={srcset}
            onLoad={this.handleImageLoad}
            onError={this.handleImageError}
          />
        )}
        
        {showFallback && (
          <div className="avatar-fallback">
            {showIcon && fallbackIcon}
            {showText && this.generateFallback()}
          </div>
        )}
        
        {showStatus && (
          <div className={css`${statusStyles} ${status}`} />
        )}
        
        {showBadge && (
          <div className={css`${badgeStyles}`}>
            {badge}
          </div>
        )}
      </div>
    );
  }
}

export default Avatar;
