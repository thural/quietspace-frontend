/** @jsx jsx */
/** @jsxFrag */
import * as React from 'react';
import type { ReactNode } from 'react';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ICarouselProps, ICarouselState, ICarouselSlide, CarouselAnimation } from './interfaces/ICarousel';
import {
  createCarouselStyles,
  createResponsiveStyles,
  createCarouselAnimations
} from './styles/Carousel.styles';

/**
 * Carousel Component
 * 
 * Enterprise-grade carousel component with theme integration
 * and responsive design. Follows class-based architecture
 * with proper error boundaries and lifecycle management.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */
class Carousel extends React.PureComponent<ICarouselProps, ICarouselState> {
  private autoPlayTimer: NodeJS.Timeout | null = null;
  private transitionTimer: NodeJS.Timeout | null = null;

  static defaultProps: Partial<ICarouselProps> = {
    variant: 'default',
    size: 'md',
    animation: 'slide',
    autoPlay: 0,
    infinite: true,
    navigation: {
      showPrevious: true,
      showNext: true,
      showDots: true,
      showThumbnails: false,
      position: 'bottom'
    },
    showIndicators: true,
    showPlayPause: false,
    disabled: false,
    loading: false,
    loadingMessage: 'Loading carousel...',
    emptyMessage: 'No slides to display',
    ariaLive: 'polite'
  };

  constructor(props: ICarouselProps) {
    super(props);
    
    this.state = {
      isMounted: false,
      currentIndex: 0,
      previousIndex: 0,
      isPlaying: false,
      isTransitioning: false,
      direction: 'forward'
    };
  }

  /**
   * Component did mount - set up carousel
   */
  public override componentDidMount(): void {
    this.setState({ isMounted: true });
    
    if (this.props.autoPlay && this.props.autoPlay > 0) {
      this.startAutoPlay();
    }
  }

  /**
   * Component did update - handle prop changes
   */
  public override componentDidUpdate(prevProps: ICarouselProps, prevState: ICarouselState): void {
    const { autoPlay, slides } = this.props;
    const { isPlaying } = this.state;

    // Handle auto-play changes
    if (prevProps.autoPlay !== autoPlay) {
      if (autoPlay && autoPlay > 0 && !isPlaying) {
        this.startAutoPlay();
      } else if (!autoPlay && isPlaying) {
        this.stopAutoPlay();
      }
    }

    // Handle slides changes
    if (prevProps.slides !== slides && slides && slides.length > 0) {
      if (this.state.currentIndex >= slides.length) {
        this.goToSlide(0);
      }
    }
  }

  /**
   * Component will unmount - clean up carousel
   */
  public override componentWillUnmount(): void {
    this.stopAutoPlay();
    if (this.transitionTimer) {
      clearTimeout(this.transitionTimer);
    }
  }

  /**
   * Start auto-play
   */
  private startAutoPlay = (): void => {
    const { autoPlay } = this.props;

    if (autoPlay && autoPlay > 0) {
      this.stopAutoPlay();
      this.autoPlayTimer = setInterval(() => {
        this.goToNext();
      }, autoPlay);
      this.setState({ isPlaying: true });
    }
  };

  /**
   * Stop auto-play
   */
  private stopAutoPlay = (): void => {
    if (this.autoPlayTimer) {
      clearInterval(this.autoPlayTimer);
      this.autoPlayTimer = null;
    }
    this.setState({ isPlaying: false });
  };

  /**
   * Go to specific slide
   */
  private goToSlide = (index: number): void => {
    const { slides, infinite, onSlideChange } = this.props;
    const { currentIndex } = this.state;

    if (!slides || slides.length === 0) return;

    let targetIndex = index;
    let direction: 'forward' | 'backward' = 'forward';

    // Handle infinite loop
    if (infinite) {
      if (index < 0) {
        targetIndex = slides.length - 1;
      } else if (index >= slides.length) {
        targetIndex = 0;
      }
    } else {
      targetIndex = Math.max(0, Math.min(index, slides.length - 1));
    }

    // Determine direction
    if (targetIndex > currentIndex) {
      direction = 'forward';
    } else if (targetIndex < currentIndex) {
      direction = 'backward';
    }

    this.setState({
      previousIndex: currentIndex,
      currentIndex: targetIndex,
      isTransitioning: true,
      direction
    });

    // Clear transition state after animation
    if (this.transitionTimer) {
      clearTimeout(this.transitionTimer);
    }
    this.transitionTimer = setTimeout(() => {
      this.setState({ isTransitioning: false });
    }, 500);

    // Call callback
    if (onSlideChange) {
      onSlideChange(targetIndex, slides[targetIndex]);
    }
  };

  /**
   * Go to previous slide
   */
  private goToPrevious = (): void => {
    const { currentIndex } = this.state;
    const { onPrevious } = this.props;

    const newIndex = currentIndex - 1;
    this.goToSlide(newIndex);

    if (onPrevious) {
      onPrevious(newIndex);
    }
  };

  /**
   * Go to next slide
   */
  private goToNext = (): void => {
    const { currentIndex } = this.state;
    const { onNext } = this.props;

    const newIndex = currentIndex + 1;
    this.goToSlide(newIndex);

    if (onNext) {
      onNext(newIndex);
    }
  };

  /**
   * Handle play/pause
   */
  private handlePlayPause = (): void => {
    const { isPlaying } = this.state;
    const { onPlay, onPause } = this.props;

    if (isPlaying) {
      this.stopAutoPlay();
      if (onPause) {
        onPause();
      }
    } else {
      this.startAutoPlay();
      if (onPlay) {
        onPlay();
      }
    }
  };

  /**
   * Handle indicator click
   */
  private handleIndicatorClick = (index: number): void => {
    this.goToSlide(index);
  };

  /**
   * Render slide
   */
  private renderSlide = (slide: ICarouselSlide, index: number): ReactNode => {
    const { slideRender } = this.props;
    const { currentIndex, isTransitioning } = this.state;

    const isActive = index === currentIndex;
    const isPrevious = index === this.state.previousIndex && isTransitioning;

    if (slideRender) {
      return slideRender(slide, index);
    }

    return (
      <div
        key={slide.key}
        className={`carousel-slide ${isActive ? 'active' : ''} ${isPrevious ? 'previous' : ''}`}
      >
        <div className="carousel-content">
          {slide.title && (
            <h3 className="carousel-slide-title">
              {slide.title}
            </h3>
          )}
          {slide.description && (
            <p className="carousel-slide-description">
              {slide.description}
            </p>
          )}
          {slide.content}
        </div>
      </div>
    );
  };

  /**
   * Render navigation
   */
  private renderNavigation = (): ReactNode => {
    const { navigation, navigationRender, slides } = this.props;
    const { currentIndex } = this.state;

    if (!navigation || !slides || slides.length <= 1) return null;

    if (navigationRender) {
      return navigationRender(navigation);
    }

    return (
      <div className="carousel-navigation">
        {navigation.showPrevious && (
          <button
            type="button"
            className="carousel-nav-button"
            onClick={this.goToPrevious}
            disabled={currentIndex === 0 && !this.props.infinite}
            aria-label="Previous slide"
          >
            {navigation.previousContent || '←'}
          </button>
        )}

        {navigation.showDots && (
          <div className="carousel-indicators">
            {slides.map((_, index) => (
              <button
                key={index}
                type="button"
                className={`carousel-indicator ${index === currentIndex ? 'active' : ''}`}
                onClick={() => this.handleIndicatorClick(index)}
                aria-label={`Go to slide ${index + 1}`}
                aria-current={index === currentIndex ? 'true' : 'false'}
              />
            ))}
          </div>
        )}

        {navigation.showNext && (
          <button
            type="button"
            className="carousel-nav-button"
            onClick={this.goToNext}
            disabled={currentIndex === slides.length - 1 && !this.props.infinite}
            aria-label="Next slide"
          >
            {navigation.nextContent || '→'}
          </button>
        )}
      </div>
    );
  };

  /**
   * Render indicators
   */
  private renderIndicators = (): ReactNode => {
    const { showIndicators, indicatorRender, slides } = this.props;
    const { currentIndex } = this.state;

    if (!showIndicators || !slides || slides.length <= 1) return null;

    return (
      <div className="carousel-indicators">
        {slides.map((_, index) => {
          if (indicatorRender) {
            return indicatorRender(index === currentIndex, index, slides.length);
          }

          return (
            <button
              key={index}
              type="button"
              className={`carousel-indicator ${index === currentIndex ? 'active' : ''}`}
              onClick={() => this.handleIndicatorClick(index)}
              aria-label={`Go to slide ${index + 1}`}
              aria-current={index === currentIndex ? 'true' : 'false'}
            />
          );
        })}
      </div>
    );
  };

  /**
   * Render play/pause button
   */
  private renderPlayPause = (): ReactNode => {
    const { showPlayPause } = this.props;
    const { isPlaying } = this.state;

    if (!showPlayPause) return null;

    return (
      <button
        type="button"
        className="carousel-play-pause"
        onClick={this.handlePlayPause}
        aria-label={isPlaying ? 'Pause' : 'Play'}
      >
        {isPlaying ? '⏸' : '▶'}
      </button>
    );
  };

  /**
   * Render thumbnails
   */
  private renderThumbnails = (): ReactNode => {
    const { navigation, slides } = this.props;
    const { currentIndex } = this.state;

    if (!navigation?.showThumbnails || !slides || slides.length <= 1) return null;

    return (
      <div className="carousel-thumbnails">
        {slides.map((slide, index) => (
          <button
            key={slide.key}
            type="button"
            className={`carousel-thumbnail ${index === currentIndex ? 'active' : ''}`}
            onClick={() => this.handleIndicatorClick(index)}
            aria-label={`Go to slide ${index + 1}`}
          >
            {slide.thumbnail || `${index + 1}`}
          </button>
        ))}
      </div>
    );
  };

  /**
   * Render loading state
   */
  private renderLoading = (): ReactNode => {
    const { loadingMessage } = this.props;

    return (
      <div className="carousel-loading">
        <div className="carousel-spinner">⏳</div>
        {loadingMessage}
      </div>
    );
  };

  /**
   * Render empty state
   */
  private renderEmpty = (): ReactNode => {
    const { emptyMessage } = this.props;

    return (
      <div className="carousel-empty">
        {emptyMessage}
      </div>
    );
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
          🚨 Carousel Error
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
      slides,
      variant = 'default',
      size = 'md',
      animation = 'slide',
      navigation,
      showIndicators,
      showPlayPause,
      disabled = false,
      loading = false,
      className,
      testId,
      id,
      ariaLabel,
      ariaDescribedBy,
      ariaLive = 'polite'
    } = this.props;

    const { isMounted, currentIndex } = this.state;

    if (!isMounted) {
      return null;
    }

    if (loading) {
      return this.renderLoading();
    }

    if (!slides || slides.length === 0) {
      return this.renderEmpty();
    }

    const carouselStyles = createCarouselStyles(theme, {
      variant,
      size,
      animation,
      navigation,
      disabled,
      loading,
      showIndicators,
      showPlayPause
    });
    const responsiveStyles = createResponsiveStyles(theme);
    const animations = createCarouselAnimations();

    return (
      <div
        className={css`${carouselStyles} ${responsiveStyles} ${animations}`}
        role="region"
        aria-label={ariaLabel || 'Carousel'}
        aria-live={ariaLive}
        data-testid={testId}
        id={id}
      >
        <div className={`carousel-container ${className || ''}`}>
          <div 
            className="carousel-track"
            style={{
              transform: `translateX(-${currentIndex * 100}%)`
            }}
          >
            {slides.map((slide, index) => this.renderSlide(slide, index))}
          </div>
        </div>
        
        {this.renderNavigation()}
        {this.renderIndicators()}
        {this.renderPlayPause()}
        {this.renderThumbnails()}
      </div>
    );
  }
}

export default Carousel;
