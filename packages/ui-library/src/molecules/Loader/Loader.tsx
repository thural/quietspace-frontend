/** @jsx jsx */
/** @jsxFrag */
import * as React from 'react';
import type { ReactNode } from 'react';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ILoaderProps, ILoaderState } from './interfaces/ILoader';
import {
  createLoaderStyles,
  createResponsiveStyles,
  createLoaderAnimations
} from './styles/Loader.styles';

/**
 * Loader Component
 * 
 * Enterprise-grade loader component with theme integration
 * and responsive design. Follows class-based architecture
 * with proper error boundaries and lifecycle management.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */
class Loader extends React.PureComponent<ILoaderProps, ILoaderState> {
  static defaultProps: Partial<ILoaderProps> = {
    loading: true,
    variant: 'default',
    size: 'md',
    showText: false,
    textPosition: 'bottom',
    speed: 'normal',
    overlay: false,
    radius: 'md',
    ariaLive: 'polite'
  };

  private animationFrame: number | null = null;

  constructor(props: ILoaderProps) {
    super(props);
    
    this.state = {
      isMounted: false,
      isAnimating: false,
      animationFrame: null
    };
  }

  /**
   * Component did mount - set up loader
   */
  public override componentDidMount(): void {
    const { loading } = this.props;

    this.setState({ isMounted: true });

    if (loading) {
      this.startAnimation();
    }
  }

  /**
   * Component did update - handle prop changes
   */
  public override componentDidUpdate(prevProps: ILoaderProps): void {
    const { loading } = this.props;

    if (prevProps.loading !== loading) {
      if (loading) {
        this.startAnimation();
      } else {
        this.stopAnimation();
      }
    }
  }

  /**
   * Component will unmount - clean up loader
   */
  public override componentWillUnmount(): void {
    const { isMounted, animationFrame } = this.state;

    if (isMounted) {
      this.stopAnimation();
    }
  }

  /**
   * Start loader animation
   */
  private startAnimation = (): void => {
    this.setState({ 
      isAnimating: true,
      animationFrame: requestAnimationFrame(() => {
        // Animation logic handled by CSS
      })
    });
  };

  /**
   * Stop loader animation
   */
  private stopAnimation = (): void => {
    const { animationFrame } = this.state;

    if (animationFrame) {
      cancelAnimationFrame(animationFrame);
    }

    this.setState({ 
      isAnimating: false,
      animationFrame: null
    });
  };

  /**
   * Render loader variant
   */
  private renderLoaderVariant = (): ReactNode => {
    const { variant, icon } = this.props;

    switch (variant) {
      case 'dots':
        return (
          <div className="loader-dots">
            <div className="dot" />
            <div className="dot" />
            <div className="dot" />
          </div>
        );
      
      case 'pulse':
        return (
          <div className="loader-pulse" />
        );
      
      case 'spinner':
        return (
          <div className="loader-spinner" />
        );
      
      case 'bars':
        return (
          <div className="loader-bars">
            <div className="bar" />
            <div className="bar" />
            <div className="bar" />
            <div className="bar" />
          </div>
        );
      
      case 'circular':
        return (
          <div className="loader-circular">
            <div className="circular-segment" />
            <div className="circular-segment" />
            <div className="circular-segment" />
            <div className="circular-segment" />
            <div className="circular-segment" />
            <div className="circular-segment" />
            <div className="circular-segment" />
            <div className="circular-segment" />
          </div>
        );
      
      default:
        if (icon) {
          return (
            <div className="loader-icon">
              {icon}
            </div>
          );
        }
        return (
          <div className="loader-spinner" />
        );
    }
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
          🚨 Loader Error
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
      loading = true,
      variant = 'default',
      size = 'md',
      color,
      backgroundColor,
      showText = false,
      text,
      textPosition = 'bottom',
      speed = 'normal',
      icon,
      overlay = false,
      overlayColor,
      overlayOpacity,
      radius = 'md',
      className,
      testId,
      id,
      ariaLabel,
      ariaDescribedBy,
      ariaValueText,
      ariaLive = 'polite'
    } = this.props;

    const { isMounted, isAnimating } = this.state;

    if (!isMounted) {
      return null;
    }

    const loaderStyles = createLoaderStyles(theme, {
      variant,
      size,
      loading,
      overlay,
      textPosition,
      radius,
      speed,
      overlayColor
    });
    const responsiveStyles = createResponsiveStyles(theme);
    const animations = createLoaderAnimations();

    const displayText = text || 'Loading...';
    const shouldShowText = showText && text;

    return (
      <div className={css`${loaderStyles} ${responsiveStyles} ${animations}`}>
        <div
          id={id}
          className={css`
            loader-container
            ${className || ''}
          `}
          data-testid={testId}
          role="status"
          aria-label={ariaLabel}
          aria-describedby={ariaDescribedBy}
          aria-valuetext={ariaValueText || displayText}
          aria-live={ariaLive}
          style={{
            color: color || undefined,
            backgroundColor: backgroundColor || undefined,
            borderRadius: radius === 'none' ? '0' : undefined,
            opacity: overlayOpacity !== undefined ? overlayOpacity : undefined
          }}
        >
          {this.renderLoaderVariant()}
          
          {shouldShowText && (
            <div className="loader-text">
              {displayText}
            </div>
          )}
        </div>
      </div>
    );
  }
}

export default Loader;
