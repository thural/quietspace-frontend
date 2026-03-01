/**
 * Carousel Component Interface
 * 
 * Enterprise-grade interface for carousel component
 * with theme integration and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../../utils/types';

/**
 * Carousel variant types
 */
export type CarouselVariant = 'default' | 'primary' | 'secondary' | 'outline' | 'ghost';

/**
 * Carousel animation types
 */
export type CarouselAnimation = 'slide' | 'fade' | 'scale' | 'flip';

/**
 * Carousel slide interface
 */
export interface ICarouselSlide {
  /** Slide key */
  key: string;
  /** Slide content */
  content: ReactNode;
  /** Slide title */
  title?: ReactNode;
  /** Slide description */
  description?: ReactNode;
  /** Slide thumbnail */
  thumbnail?: ReactNode;
  /** Slide is disabled */
  disabled?: boolean;
  /** Slide onClick handler */
  onClick?: () => void;
  /** Slide custom className */
  className?: string;
}

/**
 * Carousel navigation button interface
 */
export interface ICarouselNavigation {
  /** Show previous button */
  showPrevious?: boolean;
  /** Show next button */
  showNext?: boolean;
  /** Previous button content */
  previousContent?: ReactNode;
  /** Next button content */
  nextContent?: ReactNode;
  /** Show dots navigation */
  showDots?: boolean;
  /** Show thumbnails navigation */
  showThumbnails?: boolean;
  /** Navigation position */
  position?: 'top' | 'bottom' | 'left' | 'right';
}

/**
 * Carousel component props interface
 */
export interface ICarouselProps {
  /** Theme object for token access (required for enterprise consistency) */
  theme: ThemeTokens;
  /** Carousel slides */
  slides: ICarouselSlide[];
  /** Carousel variant for visual styling */
  variant?: CarouselVariant;
  /** Carousel size for responsive design */
  size?: ComponentSize;
  /** Carousel animation type */
  animation?: CarouselAnimation;
  /** Auto-play interval in milliseconds */
  autoPlay?: number;
  /** Infinite loop */
  infinite?: boolean;
  /** Show navigation controls */
  navigation?: ICarouselNavigation;
  /** Show indicators */
  showIndicators?: boolean;
  /** Show play/pause button */
  showPlayPause?: boolean;
  /** Carousel is disabled */
  disabled?: boolean;
  /** Carousel is loading */
  loading?: boolean;
  /** Loading message */
  loadingMessage?: ReactNode;
  /** Empty message */
  emptyMessage?: ReactNode;
  /** Slide change handler */
  onSlideChange?: (index: number, slide: ICarouselSlide) => void;
  /** Previous slide handler */
  onPrevious?: (index: number) => void;
  /** Next slide handler */
  onNext?: (index: number) => void;
  /** Play handler */
  onPlay?: () => void;
  /** Pause handler */
  onPause?: () => void;
  /** Slide render */
  slideRender?: (slide: ICarouselSlide, index: number) => ReactNode;
  /** Navigation render */
  navigationRender?: (navigation: ICarouselNavigation) => ReactNode;
  /** Indicator render */
  indicatorRender?: (active: boolean, index: number, total: number) => ReactNode;
  /** Additional CSS class name */
  className?: string;
  /** Test ID for testing purposes */
  testId?: string;
  /** Custom carousel ID */
  id?: string;
  /** Carousel aria label for accessibility */
  ariaLabel?: string;
  /** Carousel aria described by */
  ariaDescribedBy?: string;
  /** Carousel aria live region */
  ariaLive?: 'polite' | 'assertive' | 'off';
}

/**
 * Carousel style configuration interface
 */
export interface ICarouselStyleConfig {
  /** Carousel variant */
  variant?: CarouselVariant;
  /** Carousel size */
  size?: ComponentSize;
  /** Carousel animation */
  animation?: CarouselAnimation;
  /** Navigation configuration */
  navigation?: ICarouselNavigation;
  /** Disabled modifier */
  disabled?: boolean;
  /** Loading modifier */
  loading?: boolean;
  /** Show indicators modifier */
  showIndicators?: boolean;
  /** Show play pause modifier */
  showPlayPause?: boolean;
}

/**
 * Carousel component state interface
 */
export interface ICarouselState {
  /** Whether carousel is mounted */
  isMounted: boolean;
  /** Current slide index */
  currentIndex: number;
  /** Previous slide index */
  previousIndex: number;
  /** Whether carousel is playing */
  isPlaying: boolean;
  /** Whether carousel is transitioning */
  isTransitioning: boolean;
  /** Direction of transition */
  direction: 'forward' | 'backward';
}

export default ICarouselProps;
