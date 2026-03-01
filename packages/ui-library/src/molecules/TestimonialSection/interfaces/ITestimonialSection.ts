/**
 * TestimonialSection Component Interface
 * 
 * Enterprise-grade interface for testimonial section component
 * with theme integration and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../../utils/types';

/**
 * Testimonial item interface
 */
export interface TestimonialItem {
  /** Testimonial ID */
  id: string;
  /** Testimonial content */
  content: string;
  /** Testimonial author name */
  author: string;
  /** Testimonial author title */
  authorTitle?: string;
  /** Testimonial author company */
  authorCompany?: string;
  /** Testimonial author avatar */
  authorAvatar?: string;
  /** Testimonial rating */
  rating?: number;
  /** Testimonial date */
  date?: string;
  /** Testimonial is featured */
  featured?: boolean;
  /** Testimonial is verified */
  verified?: boolean;
  /** Testimonial URL */
  url?: string;
  /** Testimonial onClick handler */
  onClick?: () => void;
  /** Testimonial metadata */
  metadata?: Record<string, any>;
}

/**
 * Testimonial category interface
 */
export interface TestimonialCategory {
  /** Category ID */
  id: string;
  /** Category name */
  name: string;
  /** Category description */
  description?: string;
  /** Category icon */
  icon?: ReactNode;
  /** Category color */
  color?: string;
  /** Category testimonials */
  testimonials?: TestimonialItem[];
  /** Category is active */
  active?: boolean;
  /** Category is disabled */
  disabled?: boolean;
  /** Category onClick handler */
  onClick?: () => void;
  /** Category metadata */
  metadata?: Record<string, any>;
}

/**
 * Testimonial section action interface
 */
export interface TestimonialSectionAction {
  /** Action ID */
  id: string;
  /** Action label */
  label: string;
  /** Action icon */
  icon?: ReactNode;
  /** Action type */
  type?: 'button' | 'link';
  /** Action variant */
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'danger';
  /** Action is disabled */
  disabled?: boolean;
  /** Action is loading */
  loading?: boolean;
  /** Action URL */
  url?: string;
  /** Action onClick handler */
  onClick?: () => void;
  /** Action badge */
  badge?: ReactNode;
  /** Action metadata */
  metadata?: Record<string, any>;
}

/**
 * Testimonial section variant types
 */
export type TestimonialSectionVariant = 'default' | 'primary' | 'secondary' | 'outline' | 'ghost';

/**
 * Testimonial section layout types
 */
export type TestimonialSectionLayout = 'default' | 'grid' | 'list' | 'masonry' | 'carousel';

/**
 * Testimonial section component props interface
 */
export interface ITestimonialSectionProps {
  /** Theme object for token access (required for enterprise consistency) */
  theme: ThemeTokens;
  /** Testimonial section variant for visual styling */
  variant?: TestimonialSectionVariant;
  /** Testimonial section size for responsive design */
  size?: ComponentSize;
  /** Testimonial section layout type */
  layout?: TestimonialSectionLayout;
  /** Testimonial section is bordered */
  bordered?: boolean;
  /** Testimonial section is disabled */
  disabled?: boolean;
  /** Testimonial section is readonly */
  readonly?: boolean;
  /** Testimonial section is loading */
  loading?: boolean;
  /** Loading message */
  loadingMessage?: ReactNode;
  /** Show header */
  showHeader?: boolean;
  /** Show categories */
  showCategories?: boolean;
  /** Show actions */
  showActions?: boolean;
  /** Show ratings */
  showRatings?: boolean;
  /** Show author info */
  showAuthorInfo?: boolean;
  /** Show verification badges */
  showVerification?: boolean;
  /** Show dates */
  showDates?: boolean;
  /** Testimonial section title */
  title?: string;
  /** Testimonial section subtitle */
  subtitle?: string;
  /** Testimonial section description */
  description?: string;
  /** Testimonial items */
  testimonials?: TestimonialItem[];
  /** Testimonial categories */
  categories?: TestimonialCategory[];
  /** Testimonial section actions */
  actions?: TestimonialSectionAction[];
  /** Empty state message */
  emptyMessage?: ReactNode;
  /** Error state message */
  errorMessage?: ReactNode;
  /** Testimonial section onItemClick handler */
  onTestimonialClick?: (testimonial: TestimonialItem) => void;
  /** Testimonial section onCategoryClick handler */
  onCategoryClick?: (category: TestimonialCategory) => void;
  /** Testimonial section onActionClick handler */
  onActionClick?: (action: TestimonialSectionAction) => void;
  /** Testimonial section onClick handler */
  onClick?: () => void;
  /** Testimonial render */
  testimonialRender?: (testimonial: TestimonialItem, index: number) => ReactNode;
  /** Category render */
  categoryRender?: (category: TestimonialCategory, index: number) => ReactNode;
  /** Actions render */
  actionsRender?: (actions: TestimonialSectionAction[]) => ReactNode;
  /** Rating render */
  ratingRender?: (rating: number) => ReactNode;
  /** Empty state render */
  emptyRender?: () => ReactNode;
  /** Loading state render */
  loadingRender?: () => ReactNode;
  /** Error state render */
  errorRender?: (error: Error) => ReactNode;
  /** Additional CSS class name */
  className?: string;
  /** Test ID for testing purposes */
  testId?: string;
  /** Custom testimonial section ID */
  id?: string;
  /** Testimonial section aria label for accessibility */
  ariaLabel?: string;
  /** Testimonial section aria described by */
  ariaDescribedBy?: string;
  /** Testimonial section aria live region */
  ariaLive?: 'polite' | 'assertive' | 'off';
}

/**
 * Testimonial section style configuration interface
 */
export interface ITestimonialSectionStyleConfig {
  /** Testimonial section variant */
  variant?: TestimonialSectionVariant;
  /** Testimonial section size */
  size?: ComponentSize;
  /** Testimonial section layout type */
  layout?: TestimonialSectionLayout;
  /** Bordered modifier */
  bordered?: boolean;
  /** Disabled modifier */
  disabled?: boolean;
  /** Loading modifier */
  loading?: boolean;
  /** Has header modifier */
  hasHeader?: boolean;
  /** Has categories modifier */
  hasCategories?: boolean;
  /** Has actions modifier */
  hasActions?: boolean;
  /** Has ratings modifier */
  hasRatings?: boolean;
  /** Has author info modifier */
  hasAuthorInfo?: boolean;
  /** Has verification modifier */
  hasVerification?: boolean;
  /** Has dates modifier */
  hasDates?: boolean;
}

/**
 * Testimonial section component state interface
 */
export interface ITestimonialSectionState {
  /** Whether testimonial section is mounted */
  isMounted: boolean;
  /** Is loading */
  loading: boolean;
  /** Active category */
  activeCategory?: TestimonialCategory;
  /** Selected testimonials */
  selectedTestimonials: TestimonialItem[];
  /** Current page for carousel */
  currentPage: number;
  /** Error state */
  error?: Error;
}

export default ITestimonialSectionProps;
