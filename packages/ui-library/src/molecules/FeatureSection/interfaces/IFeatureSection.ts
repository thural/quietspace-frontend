/**
 * FeatureSection Component Interface
 * 
 * Enterprise-grade interface for feature section component
 * with theme integration and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../../utils/types';

/**
 * Feature item interface
 */
export interface FeatureItem {
  /** Feature ID */
  id: string;
  /** Feature title */
  title: string;
  /** Feature description */
  description?: string;
  /** Feature icon */
  icon?: ReactNode;
  /** Feature image */
  image?: string;
  /** Feature is featured */
  featured?: boolean;
  /** Feature is disabled */
  disabled?: boolean;
  /** Feature URL */
  url?: string;
  /** Feature onClick handler */
  onClick?: () => void;
  /** Feature metadata */
  metadata?: Record<string, any>;
}

/**
 * Feature category interface
 */
export interface FeatureCategory {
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
  /** Category items */
  items?: FeatureItem[];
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
 * Feature section action interface
 */
export interface FeatureSectionAction {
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
 * Feature section variant types
 */
export type FeatureSectionVariant = 'default' | 'primary' | 'secondary' | 'outline' | 'ghost';

/**
 * Feature section layout types
 */
export type FeatureSectionLayout = 'default' | 'grid' | 'list' | 'masonry' | 'carousel';

/**
 * Feature section component props interface
 */
export interface IFeatureSectionProps {
  /** Theme object for token access (required for enterprise consistency) */
  theme: ThemeTokens;
  /** Feature section variant for visual styling */
  variant?: FeatureSectionVariant;
  /** Feature section size for responsive design */
  size?: ComponentSize;
  /** Feature section layout type */
  layout?: FeatureSectionLayout;
  /** Feature section is bordered */
  bordered?: boolean;
  /** Feature section is disabled */
  disabled?: boolean;
  /** Feature section is readonly */
  readonly?: boolean;
  /** Feature section is loading */
  loading?: boolean;
  /** Loading message */
  loadingMessage?: ReactNode;
  /** Show header */
  showHeader?: boolean;
  /** Show categories */
  showCategories?: boolean;
  /** Show actions */
  showActions?: boolean;
  /** Feature section title */
  title?: string;
  /** Feature section subtitle */
  subtitle?: string;
  /** Feature section description */
  description?: string;
  /** Feature items */
  items?: FeatureItem[];
  /** Feature categories */
  categories?: FeatureCategory[];
  /** Feature section actions */
  actions?: FeatureSectionAction[];
  /** Empty state message */
  emptyMessage?: ReactNode;
  /** Error state message */
  errorMessage?: ReactNode;
  /** Feature section onItemClick handler */
  onItemClick?: (item: FeatureItem) => void;
  /** Feature section onCategoryClick handler */
  onCategoryClick?: (category: FeatureCategory) => void;
  /** Feature section onActionClick handler */
  onActionClick?: (action: FeatureSectionAction) => void;
  /** Feature section onClick handler */
  onClick?: () => void;
  /** Item render */
  itemRender?: (item: FeatureItem, index: number) => ReactNode;
  /** Category render */
  categoryRender?: (category: FeatureCategory, index: number) => ReactNode;
  /** Actions render */
  actionsRender?: (actions: FeatureSectionAction[]) => ReactNode;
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
  /** Custom feature section ID */
  id?: string;
  /** Feature section aria label for accessibility */
  ariaLabel?: string;
  /** Feature section aria described by */
  ariaDescribedBy?: string;
  /** Feature section aria live region */
  ariaLive?: 'polite' | 'assertive' | 'off';
}

/**
 * Feature section style configuration interface
 */
export interface IFeatureSectionStyleConfig {
  /** Feature section variant */
  variant?: FeatureSectionVariant;
  /** Feature section size */
  size?: ComponentSize;
  /** Feature section layout type */
  layout?: FeatureSectionLayout;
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
}

/**
 * Feature section component state interface
 */
export interface IFeatureSectionState {
  /** Whether feature section is mounted */
  isMounted: boolean;
  /** Is loading */
  loading: boolean;
  /** Active category */
  activeCategory?: FeatureCategory;
  /** Selected items */
  selectedItems: FeatureItem[];
  /** Error state */
  error?: Error;
}

export default IFeatureSectionProps;
