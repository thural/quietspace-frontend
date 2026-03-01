/**
 * PricingSection Component Interface
 * 
 * Enterprise-grade interface for pricing section component
 * with theme integration and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../../utils/types';

/**
 * Pricing plan interface
 */
export interface PricingPlan {
  /** Plan ID */
  id: string;
  /** Plan name */
  name: string;
  /** Plan description */
  description?: string;
  /** Plan price */
  price: number;
  /** Plan currency */
  currency?: string;
  /** Plan billing period */
  billingPeriod?: 'monthly' | 'yearly' | 'lifetime';
  /** Plan original price (for discounts) */
  originalPrice?: number;
  /** Plan features */
  features?: string[];
  /** Plan is popular */
  popular?: boolean;
  /** Plan is featured */
  featured?: boolean;
  /** Plan is disabled */
  disabled?: boolean;
  /** Plan button text */
  buttonText?: string;
  /** Plan button URL */
  buttonUrl?: string;
  /** Plan onClick handler */
  onClick?: () => void;
  /** Plan badge */
  badge?: string;
  /** Plan metadata */
  metadata?: Record<string, any>;
}

/**
 * Pricing category interface
 */
export interface PricingCategory {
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
  /** Category plans */
  plans?: PricingPlan[];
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
 * Pricing section action interface
 */
export interface PricingSectionAction {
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
 * Pricing section variant types
 */
export type PricingSectionVariant = 'default' | 'primary' | 'secondary' | 'outline' | 'ghost';

/**
 * Pricing section layout types
 */
export type PricingSectionLayout = 'default' | 'grid' | 'list' | 'comparison' | 'carousel';

/**
 * Pricing section component props interface
 */
export interface IPricingSectionProps {
  /** Theme object for token access (required for enterprise consistency) */
  theme: ThemeTokens;
  /** Pricing section variant for visual styling */
  variant?: PricingSectionVariant;
  /** Pricing section size for responsive design */
  size?: ComponentSize;
  /** Pricing section layout type */
  layout?: PricingSectionLayout;
  /** Pricing section is bordered */
  bordered?: boolean;
  /** Pricing section is disabled */
  disabled?: boolean;
  /** Pricing section is readonly */
  readonly?: boolean;
  /** Pricing section is loading */
  loading?: boolean;
  /** Loading message */
  loadingMessage?: ReactNode;
  /** Show header */
  showHeader?: boolean;
  /** Show categories */
  showCategories?: boolean;
  /** Show actions */
  showActions?: boolean;
  /** Show popular badges */
  showPopular?: boolean;
  /** Show featured badges */
  showFeatured?: boolean;
  /** Show original prices */
  showOriginalPrice?: boolean;
  /** Show billing toggle */
  showBillingToggle?: boolean;
  /** Pricing section title */
  title?: string;
  /** Pricing section subtitle */
  subtitle?: string;
  /** Pricing section description */
  description?: string;
  /** Pricing plans */
  plans?: PricingPlan[];
  /** Pricing categories */
  categories?: PricingCategory[];
  /** Pricing section actions */
  actions?: PricingSectionAction[];
  /** Empty state message */
  emptyMessage?: ReactNode;
  /** Error state message */
  errorMessage?: ReactNode;
  /** Pricing section onPlanClick handler */
  onPlanClick?: (plan: PricingPlan) => void;
  /** Pricing section onCategoryClick handler */
  onCategoryClick?: (category: PricingCategory) => void;
  /** Pricing section onActionClick handler */
  onActionClick?: (action: PricingSectionAction) => void;
  /** Pricing section onBillingToggle handler */
  onBillingToggle?: (billingPeriod: 'monthly' | 'yearly') => void;
  /** Pricing section onClick handler */
  onClick?: () => void;
  /** Plan render */
  planRender?: (plan: PricingPlan, index: number) => ReactNode;
  /** Category render */
  categoryRender?: (category: PricingCategory, index: number) => ReactNode;
  /** Actions render */
  actionsRender?: (actions: PricingSectionAction[]) => ReactNode;
  /** Price render */
  priceRender?: (price: number, currency?: string) => ReactNode;
  /** Feature render */
  featureRender?: (feature: string, index: number) => ReactNode;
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
  /** Custom pricing section ID */
  id?: string;
  /** Pricing section aria label for accessibility */
  ariaLabel?: string;
  /** Pricing section aria described by */
  ariaDescribedBy?: string;
  /** Pricing section aria live region */
  ariaLive?: 'polite' | 'assertive' | 'off';
}

/**
 * Pricing section style configuration interface
 */
export interface IPricingSectionStyleConfig {
  /** Pricing section variant */
  variant?: PricingSectionVariant;
  /** Pricing section size */
  size?: ComponentSize;
  /** Pricing section layout type */
  layout?: PricingSectionLayout;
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
  /** Has popular modifier */
  hasPopular?: boolean;
  /** Has featured modifier */
  hasFeatured?: boolean;
  /** Has original price modifier */
  hasOriginalPrice?: boolean;
  /** Has billing toggle modifier */
  hasBillingToggle?: boolean;
}

/**
 * Pricing section component state interface
 */
export interface IPricingSectionState {
  /** Whether pricing section is mounted */
  isMounted: boolean;
  /** Is loading */
  loading: boolean;
  /** Active category */
  activeCategory?: PricingCategory;
  /** Selected plans */
  selectedPlans: PricingPlan[];
  /** Current billing period */
  billingPeriod: 'monthly' | 'yearly';
  /** Current page for carousel */
  currentPage: number;
  /** Error state */
  error?: Error;
}

export default IPricingSectionProps;
