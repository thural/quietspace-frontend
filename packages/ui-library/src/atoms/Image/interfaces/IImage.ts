/**
 * Consolidated Image Component Interfaces
 * 
 * Unified TypeScript interfaces for the Image component with enterprise-grade
 * functionality including theme integration, responsive design, and accessibility.
 * 
 * @author QuietSpace UI Library
 * @version 3.0.0
 */

import { RefObject, ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Image object fit options
 */
export type ImageObjectFit = 'cover' | 'contain' | 'fill' | 'none' | 'scale-down';

/**
 * Image loading strategies
 */
export type ImageLoading = 'eager' | 'lazy';

/**
 * Image decoding options
 */
export type ImageDecoding = 'sync' | 'async' | 'auto';

/**
 * Image component state interface for lifecycle management
 */
export interface IImageState {
  /** Whether the image has failed to load */
  hasError?: boolean;
  /** Whether the image is currently loading */
  isLoading?: boolean;
  /** Error information if image loading fails */
  error?: Error | null;
  /** Additional error details from React error boundary */
  errorInfo?: any;
}

/**
 * Image style configuration options
 */
export interface IImageStyleConfig {
  /** Custom border radius override */
  customRadius?: string;
  /** Custom border width */
  borderWidth?: string;
  /** Custom border color */
  borderColor?: string;
  /** Custom box shadow */
  boxShadow?: string;
  /** Custom opacity */
  opacity?: number;
  /** Custom filter effects */
  filter?: string;
  /** Custom transform */
  transform?: string;
  /** Custom transition */
  transition?: string;
  /** Responsive image sizes */
  responsiveSizes?: {
    xs?: { width?: string | number; height?: string | number };
    sm?: { width?: string | number; height?: string | number };
    md?: { width?: string | number; height?: string | number };
    lg?: { width?: string | number; height?: string | number };
    xl?: { width?: string | number; height?: string | number };
  };
}

/**
 * Image source set for responsive images
 */
export interface IImageSourceSet {
  /** Source URL */
  src: string;
  /** Image width descriptor */
  width?: string;
  /** Image pixel density descriptor */
  density?: string;
  /** Media query condition */
  media?: string;
}

/**
 * Consolidated Image component props interface
 * 
 * Enterprise-grade image component with comprehensive loading states,
 * responsive design, and accessibility features.
 */
export interface IImageProps {
  /** Image source URL */
  src?: string;
  /** Alt text for accessibility */
  alt?: string;
  /** Image width */
  width?: string | number;
  /** Image height */
  height?: string | number;
  /** Border radius */
  radius?: string;
  /** Object fit property */
  fit?: ImageObjectFit;
  /** Image loading strategy */
  loading?: ImageLoading;
  /** Image decoding strategy */
  decoding?: ImageDecoding;
  /** Image source set for responsive images */
  srcSet?: string;
  /** Image sizes attribute for responsive images */
  sizes?: string;
  /** Multiple image sources for art direction */
  sources?: IImageSourceSet[];
  /** React ref for DOM element access */
  ref?: RefObject<HTMLImageElement>;
  /** Unique identifier for the image */
  id?: string;
  /** Theme tokens object for styling */
  theme?: ThemeTokens;
  /** CSS class name */
  className?: string;
  /** Test ID for testing */
  testId?: string;
  /** Image load event handler */
  onLoad?: (event: React.SyntheticEvent<HTMLImageElement>) => void;
  /** Image error event handler */
  onError?: (event: React.SyntheticEvent<HTMLImageElement>) => void;
  /** Image load start handler */
  onLoadStart?: (event: React.SyntheticEvent<HTMLImageElement>) => void;
  /** Image load end handler */
  onLoadEnd?: (event: React.SyntheticEvent<HTMLImageElement>) => void;
  /** Click handler for image */
  onClick?: (event: React.MouseEvent<HTMLImageElement>) => void;
  /** Focus handler for image */
  onFocus?: (event: React.FocusEvent<HTMLImageElement>) => void;
  /** Blur handler for image */
  onBlur?: (event: React.FocusEvent<HTMLImageElement>) => void;
  /** Keyboard handler for image */
  onKeyDown?: (event: React.KeyboardEvent<HTMLImageElement>) => void;
  /** Style configuration options */
  styleConfig?: IImageStyleConfig;
  /** Inline styles */
  style?: React.CSSProperties;
  /** Fallback content for loading/error states */
  fallback?: ReactNode;
  /** Placeholder content while loading */
  placeholder?: ReactNode;
  /** Error content for failed loads */
  errorContent?: ReactNode;
  /** Whether to show loading indicator */
  showLoading?: boolean;
  /** Whether image is draggable */
  draggable?: boolean;
  /** Whether image is clickable */
  clickable?: boolean;
  /** Image role for accessibility */
  role?: string;
  /** ARIA label for accessibility */
  ariaLabel?: string;
  /** ARIA describedby for accessibility */
  ariaDescribedBy?: string;
  /** Whether image is decorative */
  decorative?: boolean;
  /** Crossorigin attribute for CORS */
  crossOrigin?: 'anonymous' | 'use-credentials';
  /** Image referrer policy */
  referrerPolicy?: 'no-referrer' | 'no-referrer-when-downgrade' | 'origin' | 'origin-when-cross-origin' | 'same-origin' | 'strict-origin-when-cross-origin' | 'unsafe-url';
  /** Image importance for loading priority */
  importance?: 'high' | 'low' | 'auto';
  /** Whether to fetch image immediately */
  fetchPriority?: 'high' | 'low' | 'auto';
}

/**
 * Image component theme tokens interface
 */
export interface IImageThemeTokens {
  /** Default image styles */
  defaults: {
    borderRadius: string;
    borderWidth: string;
    borderColor: string;
    boxShadow: string;
    opacity: number;
  };
  /** Loading state styles */
  loading: {
    backgroundColor: string;
    spinnerColor: string;
  };
  /** Error state styles */
  error: {
    backgroundColor: string;
    textColor: string;
    iconColor: string;
  };
  /** Responsive breakpoints */
  breakpoints: {
    xs: string;
    sm: string;
    md: string;
    lg: string;
    xl: string;
  };
}
