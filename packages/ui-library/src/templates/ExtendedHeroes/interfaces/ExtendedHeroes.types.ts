/**
 * Extended Hero Components Interfaces
 * 
 * TypeScript interfaces for extended hero components to achieve
 * full Mantine UI parity with comprehensive hero section variants.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Extended hero types
 */
export type ExtendedHeroType = 'split' | 'video' | 'illustration' | 'form';

/**
 * Extended hero variants
 */
export type ExtendedHeroVariant = 'primary' | 'secondary' | 'dark' | 'light' | 'gradient' | 'overlay';

/**
 * Extended hero sizes
 */
export type ExtendedHeroSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

/**
 * Extended hero alignments
 */
export type ExtendedHeroAlignment = 'left' | 'center' | 'right';

/**
 * Hero action interface
 */
export interface HeroAction {
  /** Action ID */
  id: string;
  /** Action label */
  label: string;
  /** Action URL */
  url?: string;
  /** Action variant */
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  /** Action size */
  size?: 'sm' | 'md' | 'lg';
  /** Action icon */
  icon?: ReactNode;
  /** Action is disabled */
  disabled?: boolean;
  /** Action handler */
  onClick?: () => void;
}

/**
 * Hero content interface
 */
export interface HeroContent {
  /** Title */
  title: string;
  /** Subtitle */
  subtitle?: string;
  /** Description */
  description?: string;
  /** Actions */
  actions?: HeroAction[];
  /** Custom content */
  customContent?: ReactNode;
}

/**
 * Split hero props
 */
export interface ISplitHeroProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Left content */
  leftContent: HeroContent;
  
  /** Right content */
  rightContent: HeroContent;
  
  /** Hero variant */
  variant?: ExtendedHeroVariant;
  
  /** Hero size */
  size?: ExtendedHeroSize;
  
  /** Background color */
  backgroundColor?: string;
  
  /** Background image */
  backgroundImage?: string;
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** On action click */
  onActionClick?: (action: HeroAction) => void;
}

/**
 * Video hero props
 */
export interface IVideoHeroProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Content */
  content: HeroContent;
  
  /** Video URL */
  videoUrl: string;
  
  /** Video poster image */
  posterImage?: string;
  
  /** Video autoplay */
  autoplay?: boolean;
  
  /** Video muted */
  muted?: boolean;
  
  /** Video loop */
  loop?: boolean;
  
  /** Video controls */
  controls?: boolean;
  
  /** Hero variant */
  variant?: ExtendedHeroVariant;
  
  /** Hero size */
  size?: ExtendedHeroSize;
  
  /** Content alignment */
  alignment?: ExtendedHeroAlignment;
  
  /** Overlay opacity */
  overlayOpacity?: number;
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** On action click */
  onActionClick?: (action: HeroAction) => void;
}

/**
 * Illustration hero props
 */
export interface IIllustrationHeroProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Content */
  content: HeroContent;
  
  /** Illustration */
  illustration: ReactNode;
  
  /** Illustration position */
  illustrationPosition?: 'left' | 'right' | 'top' | 'bottom';
  
  /** Hero variant */
  variant?: ExtendedHeroVariant;
  
  /** Hero size */
  size?: ExtendedHeroSize;
  
  /** Content alignment */
  alignment?: ExtendedHeroAlignment;
  
  /** Background color */
  backgroundColor?: string;
  
  /** Background pattern */
  backgroundPattern?: 'dots' | 'lines' | 'grid' | 'waves';
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** On action click */
  onActionClick?: (action: HeroAction) => void;
}

/**
 * Form hero props
 */
export interface IFormHeroProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Content */
  content: HeroContent;
  
  /** Form content */
  formContent: ReactNode;
  
  /** Form position */
  formPosition?: 'left' | 'right';
  
  /** Hero variant */
  variant?: ExtendedHeroVariant;
  
  /** Hero size */
  size?: ExtendedHeroSize;
  
  /** Content alignment */
  alignment?: ExtendedHeroAlignment;
  
  /** Background color */
  backgroundColor?: string;
  
  /** Background image */
  backgroundImage?: string;
  
  /** Form background */
  formBackground?: string;
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** On action click */
  onActionClick?: (action: HeroAction) => void;
  
  /** On form submit */
  onFormSubmit?: (formData: any) => void;
}

/**
 * Extended hero configuration
 */
export interface ExtendedHeroConfig {
  /** Show overlay */
  showOverlay?: boolean;
  /** Show pattern */
  showPattern?: boolean;
  /** Animated */
  animated?: boolean;
  /** Parallax */
  parallax?: boolean;
  /** Responsive */
  responsive?: boolean;
  /** Full height */
  fullHeight?: boolean;
}

/**
 * Extended hero state
 */
export interface IExtendedHeroState {
  /** Video is playing */
  isPlaying: boolean;
  /** Form is submitting */
  isSubmitting: boolean;
  /** Form data */
  formData: Record<string, any>;
}
