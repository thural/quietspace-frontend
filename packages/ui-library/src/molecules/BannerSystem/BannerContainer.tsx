/**
 * Banner Container Component
 * 
 * Enterprise-grade banner container with multiple banner management,
 * positioning, and comprehensive state handling.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import * as React from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { 
  IBannerContainerProps, 
  IBannerContainerState,
  Banner,
  BannerPosition,
  BannerVariant,
  BannerSize
} from './interfaces/BannerSystem.types';
import { createBannerContainerStyles } from './styles/BannerSystem.styles';

// Import components
import Banner from './Banner';

/**
 * Banner Container Component
 * 
 * A comprehensive banner container that manages multiple banners,
 * handles positioning, and provides banner lifecycle management.
 * Follows atomic design principles as a molecule component.
 */
export class BannerContainer extends React.PureComponent<IBannerContainerProps, IBannerContainerState> {
  static defaultProps: Partial<IBannerContainerProps> = {
    position: 'top',
    variant: 'default',
    size: 'md',
    maxBanners: 5,
    testId: 'banner-container'
  };

  constructor(props: IBannerContainerProps) {
    super(props);
    
    // Initialize visible banners based on maxBanners
    const visibleBanners = props.banners
      .slice(0, props.maxBanners || 5)
      .sort((a, b) => (b.priority || 0) - (a.priority || 0));
    
    this.state = {
      visibleBanners,
      dismissedBanners: new Set(),
      hoveredBanner: null,
      animationStates: new Map()
    };
  }

  /**
   * Component did mount - initialize animation states
   */
  public componentDidMount(): void {
    this.initializeAnimationStates();
  }

  /**
   * Component did update - handle prop changes
   */
  public componentDidUpdate(prevProps: IBannerContainerProps): void => {
    if (prevProps.banners !== this.props.banners) {
      this.updateVisibleBanners();
    }
  }

  /**
   * Initialize animation states for visible banners
   */
  private initializeAnimationStates = (): void => {
    const { visibleBanners } = this.state;
    const animationStates = new Map();
    
    visibleBanners.forEach((banner, index) => {
      animationStates.set(banner.id, 'entering');
      
      // Stagger animations
      setTimeout(() => {
        this.setState(prevState => ({
          animationStates: new Map(prevState.animationStates.set(banner.id, 'entered'))
        }));
      }, index * 100);
    });
    
    this.setState({ animationStates });
  };

  /**
   * Update visible banners based on props and dismissed banners
   */
  private updateVisibleBanners = (): void => {
    const { banners, maxBanners } = this.props;
    const { dismissedBanners } = this.state;
    
    // Filter out dismissed banners and sort by priority
    const availableBanners = banners
      .filter(banner => !dismissedBanners.has(banner.id))
      .sort((a, b) => (b.priority || 0) - (a.priority || 0));
    
    // Limit to maxBanners
    const visibleBanners = availableBanners.slice(0, maxBanners || 5);
    
    this.setState({ visibleBanners });
    this.initializeAnimationStates();
  };

  /**
   * Handle banner dismiss
   */
  private handleBannerDismiss = (banner: Banner): void => {
    const { onBannerDismiss } = this.props;
    
    // Add to dismissed banners
    this.setState(prevState => {
      const newDismissed = new Set(prevState.dismissedBanners);
      newDismissed.add(banner.id);
      return { dismissedBanners: newDismissed };
    });
    
    // Start exit animation
    this.setState(prevState => ({
      animationStates: new Map(prevState.animationStates.set(banner.id, 'exiting'))
    }));
    
    // Remove banner after animation
    setTimeout(() => {
      this.setState(prevState => {
        const newAnimationStates = new Map(prevState.animationStates);
        newAnimationStates.delete(banner.id);
        return { animationStates: newAnimationStates };
      });
      
      this.updateVisibleBanners();
    }, 300);
    
    // Call callback
    if (onBannerDismiss) {
      onBannerDismiss(banner);
    }
    
    // Check if all banners are dismissed
    this.checkAllDismissed();
  };

  /**
   * Handle banner click
   */
  private handleBannerClick = (banner: Banner): void => {
    const { onBannerClick } = this.props;
    
    if (onBannerClick) {
      onBannerClick(banner);
    }
  };

  /**
   * Handle action click
   */
  private handleActionClick = (banner: Banner, action: any): void => {
    const { onActionClick } = this.props;
    
    if (onActionClick) {
      onActionClick(banner, action);
    }
  };

  /**
   * Handle banner hover
   */
  private handleBannerHover = (bannerId: string | null): void => {
    this.setState({ hoveredBanner: bannerId });
  };

  /**
   * Check if all banners are dismissed
   */
  private checkAllDismissed = (): void => {
    const { banners, onAllDismissed } = this.props;
    const { dismissedBanners } = this.state;
    
    const allDismissed = banners.every(banner => dismissedBanners.has(banner.id));
    
    if (allDismissed && onAllDismissed) {
      onAllDismissed();
    }
  };

  /**
   * Validates component props
   */
  private validateProps = (props: IBannerContainerProps): boolean => {
    if (!props.banners || props.banners.length === 0) {
      console.warn('BannerContainer: banners prop is required and cannot be empty');
      return false;
    }
    
    return true;
  };

  /**
   * Validates theme prop presence
   */
  private validateTheme = (): void => {
    if (!this.props.theme) {
      throw new Error('BannerContainer component requires a theme prop');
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
   * Render individual banner
   */
  private renderBanner = (banner: Banner, index: number): React.ReactNode => {
    const { theme, variant, size, position } = this.props;
    const { animationStates } = this.state;
    
    const animationState = animationStates.get(banner.id) || 'entering';
    
    return (
      <Banner
        key={banner.id}
        theme={theme}
        banner={banner}
        variant={variant}
        size={size}
        position={position}
        animated={true}
        animation="slide"
        onClick={this.handleBannerClick}
        onDismiss={this.handleBannerDismiss}
        onActionClick={this.handleActionClick}
        style={{
          marginBottom: index < this.state.visibleBanners.length - 1 ? theme.spacing.sm : 0
        }}
      />
    );
  };

  /**
   * Main render method
   */
  public override render(): React.ReactNode {
    const {
      theme,
      position,
      variant,
      size,
      maxBanners,
      className,
      testId
    } = this.props;

    const { visibleBanners } = this.state;

    // Validate props
    if (!this.validateProps(this.props)) {
      return null;
    }

    // Don't render if no visible banners
    if (visibleBanners.length === 0) return null;

    // Get theme
    const containerTheme = this.getTheme();

    // Generate styles
    const containerStyles = createBannerContainerStyles(containerTheme, {
      position,
      variant,
      size,
      sticky: true,
      zIndex: 1000
    });

    // Combine class names
    const combinedClassName = [
      containerStyles,
      className
    ].filter(Boolean).join(' ');

    return (
      <div
        className={combinedClassName}
        data-testid={testId}
        role="alertdialog"
        aria-label="Banner notifications"
      >
        {visibleBanners.map((banner, index) => this.renderBanner(banner, index))}
      </div>
    );
  }
}

export default BannerContainer;
