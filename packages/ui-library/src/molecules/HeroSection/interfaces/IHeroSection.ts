/**
 * HeroSection Component Interface
 * 
 * Enterprise-grade interface for hero section component
 * with theme integration and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../../utils/types';

/**
 * Hero section action interface
 */
export interface HeroSectionAction {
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
 * Hero section background interface
 */
export interface HeroSectionBackground {
  /** Background type */
  type?: 'image' | 'video' | 'gradient' | 'color';
  /** Background source */
  src?: string;
  /** Background color */
  color?: string;
  /** Background gradient */
  gradient?: {
    start: string;
    end: string;
    direction?: 'to-right' | 'to-left' | 'to-bottom' | 'to-top' | 'to-bottom-right' | 'to-bottom-left' | 'to-top-right' | 'to-top-left';
  };
  /** Background overlay */
  overlay?: {
    color: string;
    opacity: number;
  };
  /** Background metadata */
  metadata?: Record<string, any>;
}

/**
 * Hero section variant types
 */
export type HeroSectionVariant = 'default' | 'primary' | 'secondary' | 'outline' | 'ghost';

/**
 * Hero section layout types
 */
export type HeroSectionLayout = 'default' | 'centered' | 'split' | 'stacked';

/**
 * Hero section component props interface
 */
export interface IHeroSectionProps {
  /** Theme object for token access (required for enterprise consistency) */
  theme: ThemeTokens;
  /** Hero section variant for visual styling */
  variant?: HeroSectionVariant;
  /** Hero section size for responsive design */
  size?: ComponentSize;
  /** Hero section layout type */
  layout?: HeroSectionLayout;
  /** Hero section is bordered */
  bordered?: boolean;
  /** Hero section is disabled */
  disabled?: boolean;
  /** Hero section is readonly */
  readonly?: boolean;
  /** Hero section is loading */
  loading?: boolean;
  /** Loading message */
  loadingMessage?: ReactNode;
  /** Show overlay */
  showOverlay?: boolean;
  /** Hero section title */
  title?: string;
  /** Hero section subtitle */
  subtitle?: string;
  /** Hero section description */
  description?: string;
  /** Hero section background */
  background?: HeroSectionBackground;
  /** Hero section actions */
  actions?: HeroSectionAction[];
  /** Hero section content */
  content?: ReactNode;
  /** Hero section height */
  height?: number | string;
  /** Hero section minHeight */
  minHeight?: number | string;
  /** Hero section maxHeight */
  maxHeight?: number | string;
  /** Empty state message */
  emptyMessage?: ReactNode;
  /** Error state message */
  errorMessage?: ReactNode;
  /** Hero section onTitleClick handler */
  onTitleClick?: () => void;
  /** Hero section onSubtitleClick handler */
  onSubtitleClick?: () => void;
  /** Hero section onActionClick handler */
  onActionClick?: (action: HeroSectionAction) => void;
  /** Hero section onClick handler */
  onClick?: () => void;
  /** Title render */
  titleRender?: () => ReactNode;
  /** Subtitle render */
  subtitleRender?: () => ReactNode;
  /** Description render */
  descriptionRender?: () => ReactNode;
  /** Content render */
  contentRender?: () => ReactNode;
  /** Actions render */
  actionsRender?: (actions: HeroSectionAction[]) => ReactNode;
  /** Background render */
  backgroundRender?: (background: HeroSectionBackground) => ReactNode;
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
  /** Custom hero section ID */
  id?: string;
  /** Hero section aria label for accessibility */
  ariaLabel?: string;
  /** Hero section aria described by */
  ariaDescribedBy?: string;
  /** Hero section aria live region */
  ariaLive?: 'polite' | 'assertive' | 'off';
}

/**
 * Hero section style configuration interface
 */
export interface IHeroSectionStyleConfig {
  /** Hero section variant */
  variant?: HeroSectionVariant;
  /** Hero section size */
  size?: ComponentSize;
  /** Hero section layout type */
  layout?: HeroSectionLayout;
  /** Bordered modifier */
  bordered?: boolean;
  /** Disabled modifier */
  disabled?: boolean;
  /** Loading modifier */
  loading?: boolean;
  /** Has overlay modifier */
  hasOverlay?: boolean;
  /** Has title modifier */
  hasTitle?: boolean;
  /** Has subtitle modifier */
  hasSubtitle?: boolean;
  /** Has description modifier */
  hasDescription?: boolean;
  /** Has actions modifier */
  hasActions?: boolean;
  /** Has background modifier */
  hasBackground?: boolean;
  /** Hero section height */
  height?: number | string;
}

/**
 * Hero section component state interface
 */
export interface IHeroSectionState {
  /** Whether hero section is mounted */
  isMounted: boolean;
  /** Is loading */
  loading: boolean;
  /** Active action */
  activeAction?: HeroSectionAction;
  /** Background loaded */
  backgroundLoaded: boolean;
  /** Error state */
  error?: Error;
}

export default IHeroSectionProps;
