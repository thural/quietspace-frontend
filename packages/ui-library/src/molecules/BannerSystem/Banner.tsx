/**
 * Banner Component
 * 
 * Enterprise-grade banner component with promotional banners
 * and notification displays with comprehensive theming.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import * as React from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { 
  IBannerProps, 
  IBannerState,
  Banner,
  BannerType,
  BannerVariant,
  BannerSize,
  BannerPosition,
  BannerAnimation,
  BannerAction
} from './interfaces/BannerSystem.types';
import {
  createBannerStyles,
  createNotificationBannerStyles,
  createPromotionBannerStyles,
  createAnnouncementBannerStyles
} from './styles/BannerSystem.styles';

// Import atoms for composition
import Text from '../../atoms/Text';
import Button from '../../atoms/Button';

/**
 * Banner Component
 * 
 * A comprehensive banner component that provides promotional banners,
 * notification displays, and interactive features with animations.
 * Follows atomic design principles as a molecule component.
 */
export class Banner extends React.PureComponent<IBannerProps, IBannerState> {
  static defaultProps: Partial<IBannerProps> = {
    variant: 'default',
    size: 'md',
    position: 'top',
    animated: true,
    animation: 'slide',
    testId: 'banner'
  };

  private dismissTimeout: NodeJS.Timeout | null = null;
  private progressInterval: NodeJS.Timeout | null = null;

  constructor(props: IBannerProps) {
    super(props);
    
    this.state = {
      isHovered: false,
      isDismissed: false,
      progress: 0,
      animationState: 'entering'
    };
  }

  /**
   * Component did mount - initialize auto-dismiss and progress
   */
  public componentDidMount(): void => {
    this.initializeAutoDismiss();
    this.initializeProgress();
    this.startAnimation();
  }

  /**
   * Component did update - handle prop changes
   */
  public componentDidUpdate(prevProps: IBannerProps): void => {
    if (prevProps.banner !== this.props.banner) {
      this.resetState();
      this.initializeAutoDismiss();
      this.initializeProgress();
      this.startAnimation();
    }
  }

  /**
   * Component will unmount - cleanup timeouts
   */
  public componentWillUnmount(): void {
    this.cleanupTimeouts();
  }

  /**
   * Reset component state
   */
  private resetState = (): void => {
    this.setState({
      isHovered: false,
      isDismissed: false,
      progress: 0,
      animationState: 'entering'
    });
  };

  /**
   * Initialize auto-dismiss
   */
  private initializeAutoDismiss = (): void => {
    const { banner } = this.props;
    
    if (banner.config?.autoDismiss && banner.config.dismissTimeout) {
      this.dismissTimeout = setTimeout(() => {
        this.handleDismiss();
      }, banner.config.dismissTimeout);
    }
  };

  /**
   * Initialize progress bar
   */
  private initializeProgress = (): void => {
    const { banner } = this.props;
    
    if (banner.config?.showProgress && banner.config?.autoDismiss && banner.config?.dismissTimeout) {
      const interval = 100; // Update every 100ms
      const totalSteps = (banner.config.dismissTimeout || 5000) / interval;
      let currentStep = 0;
      
      this.progressInterval = setInterval(() => {
        currentStep++;
        const progress = (currentStep / totalSteps) * 100;
        
        this.setState({ progress });
        
        if (currentStep >= totalSteps) {
          this.cleanupProgressInterval();
        }
      }, interval);
    }
  };

  /**
   * Start animation
   */
  private startAnimation = (): void => {
    if (!this.props.animated) return;
    
    this.setState({ animationState: 'entering' });
    
    setTimeout(() => {
      this.setState({ animationState: 'entered' });
    }, this.props.banner.config?.animationDuration || 300);
  };

  /**
   * Start exit animation
   */
  private startExitAnimation = (): void => {
    if (!this.props.animated) return;
    
    this.setState({ animationState: 'exiting' });
    
    setTimeout(() => {
      this.setState({ animationState: 'exited' });
    }, this.props.banner.config?.animationDuration || 300);
  };

  /**
   * Cleanup timeouts
   */
  private cleanupTimeouts = (): void => {
    if (this.dismissTimeout) {
      clearTimeout(this.dismissTimeout);
      this.dismissTimeout = null;
    }
    
    this.cleanupProgressInterval();
  };

  /**
   * Cleanup progress interval
   */
  private cleanupProgressInterval = (): void => {
    if (this.progressInterval) {
      clearInterval(this.progressInterval);
      this.progressInterval = null;
    }
  };

  /**
   * Handle mouse enter
   */
  private handleMouseEnter = (): void => {
    const { banner } = this.props;
    
    this.setState({ isHovered: true });
    
    // Pause auto-dismiss on hover if configured
    if (banner.config?.pauseOnHover && this.dismissTimeout) {
      clearTimeout(this.dismissTimeout);
      this.dismissTimeout = null;
    }
  };

  /**
   * Handle mouse leave
   */
  private handleMouseLeave = (): void => {
    const { banner } = this.props;
    
    this.setState({ isHovered: false });
    
    // Resume auto-dismiss on leave if configured
    if (banner.config?.pauseOnHover && banner.config?.autoDismiss && banner.config?.dismissTimeout) {
      this.initializeAutoDismiss();
    }
  };

  /**
   * Handle banner click
   */
  private handleBannerClick = (): void => {
    const { banner, onClick } = this.props;
    
    if (onClick) {
      onClick(banner);
    }
  };

  /**
   * Handle dismiss
   */
  private handleDismiss = (): void => {
    const { banner, onDismiss } = this.props;
    
    this.startExitAnimation();
    
    setTimeout(() => {
      this.setState({ isDismissed: true });
      
      if (onDismiss) {
        onDismiss(banner);
      }
    }, this.props.banner.config?.animationDuration || 300);
  };

  /**
   * Handle action click
   */
  private handleActionClick = (action: BannerAction, event: React.MouseEvent): void => {
    event.stopPropagation();
    
    const { banner, onActionClick } = this.props;
    
    if (action.onClick) {
      action.onClick();
    }
    
    if (onActionClick) {
      onActionClick(banner, action);
    }
    
    // Handle link navigation
    if (action.type === 'link' && action.url) {
      window.open(action.url, '_blank');
    }
  };

  /**
   * Get banner icon
   */
  private getBannerIcon = (type: BannerType): ReactNode => {
    const iconMap: Record<BannerType, ReactNode> = {
      info: 'ℹ️',
      success: '✅',
      warning: '⚠️',
      error: '❌',
      promotion: '🎉',
      announcement: '📢',
      notification: '🔔'
    };
    
    return this.props.banner.icon || iconMap[type] || iconMap.info;
  };

  /**
   * Validates component props
   */
  private validateProps = (props: IBannerProps): boolean => {
    if (!props.banner) {
      console.warn('Banner: banner prop is required');
      return false;
    }
    
    if (!props.banner.message) {
      console.warn('Banner: banner message is required');
      return false;
    }
    
    return true;
  };

  /**
   * Validates theme prop presence
   */
  private validateTheme = (): void => {
    if (!this.props.theme) {
      throw new Error('Banner component requires a theme prop');
    }
  };

  /**
   * Get theme for styling
   */
  private getTheme = (): ThemeTokens => {
    this.validateTheme();
    return this.props.theme!;
  };

  /**
   * Render banner actions
   */
  private renderBannerActions = (): React.ReactNode => {
    const { theme, banner } = this.props;
    
    if (!banner.actions || banner.actions.length === 0) return null;
    
    return (
      <div className="banner-actions">
        {banner.actions.map(action => (
          <button
            key={action.id}
            className={`action-button ${action.primary ? 'primary' : ''}`}
            onClick={(e) => this.handleActionClick(action, e)}
            disabled={action.disabled}
          >
            {action.icon && <span>{action.icon}</span>}
            {action.label}
          </button>
        ))}
      </div>
    );
  };

  /**
   * Render progress bar
   */
  private renderProgressBar = (): React.ReactNode => {
    const { theme, banner } = this.props;
    const { progress } = this.state;
    
    if (!banner.config?.showProgress || !banner.config?.autoDismiss) return null;
    
    return (
      <div className="banner-progress">
        <div 
          className="progress-fill" 
          style={{ width: `${progress}%` }}
        />
      </div>
    );
  };

  /**
   * Main render method
   */
  public override render(): React.ReactNode {
    const {
      theme,
      banner,
      variant,
      size,
      position,
      animated,
      animation,
      className,
      testId
    } = this.props;

    const { isHovered, isDismissed, animationState } = this.state;

    // Validate props
    if (!this.validateProps(this.props)) {
      return null;
    }

    // Don't render if dismissed
    if (isDismissed) return null;

    // Get theme
    const bannerTheme = this.getTheme();

    // Generate styles
    const bannerStyles = createBannerStyles(bannerTheme, {
      type: banner.type,
      variant,
      size,
      animated,
      animation,
      showIcon: banner.config?.showIcon !== false,
      showActions: banner.actions && banner.actions.length > 0,
      showClose: banner.config?.showClose !== false && banner.dismissible !== false,
      showProgress: banner.config?.showProgress,
      fullWidth: banner.config?.fullWidth
    });

    // Combine class names
    const combinedClassName = [
      bannerStyles,
      animationState,
      className
    ].filter(Boolean).join(' ');

    return (
      <div
        className={combinedClassName}
        data-testid={testId}
        onMouseEnter={this.handleMouseEnter}
        onMouseLeave={this.handleMouseLeave}
        onClick={this.handleBannerClick}
        role="alert"
        aria-label={`${banner.type}: ${banner.title || banner.message}`}
      >
        {/* Banner Icon */}
        {banner.config?.showIcon !== false && (
          <div className="banner-icon">
            {this.getBannerIcon(banner.type)}
          </div>
        )}
        
        {/* Banner Content */}
        <div className="banner-content">
          {banner.title && (
            <h3 className="banner-title">{banner.title}</h3>
          )}
          
          <p className="banner-message">{banner.message}</p>
          
          {banner.description && (
            <p className="banner-description">{banner.description}</p>
          )}
          
          {/* Banner Actions */}
          {this.renderBannerActions()}
        </div>
        
        {/* Close Button */}
        {banner.config?.showClose !== false && banner.dismissible !== false && (
          <button
            className="banner-close"
            onClick={(e) => {
              e.stopPropagation();
              this.handleDismiss();
            }}
            title="Dismiss"
          >
            ✕
          </button>
        )}
        
        {/* Progress Bar */}
        {this.renderProgressBar()}
      </div>
    );
  }
}

export default Banner;
