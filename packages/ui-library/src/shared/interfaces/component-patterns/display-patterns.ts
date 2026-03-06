/**
 * Display Pattern Interfaces
 * 
 * Reusable interfaces for common display patterns
 * that can be applied across any similar components.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import type { ReactNode, MouseEvent } from 'react';
import type { ComponentSize, ComponentSpacing, ComponentVariant } from './utility-types';

/**
 * Icon configuration for any component
 */
export interface IIconConfig {
  /** Icon source (string, component, or SVG) */
  icon?: string | ReactNode;

  /** Icon position */
  position?: 'left' | 'right' | 'top' | 'bottom';

  /** Icon size */
  size?: ComponentSize;

  /** Icon color */
  color?: string;

  /** Whether to show icon */
  show?: boolean;

  /** Icon spacing from content */
  spacing?: ComponentSpacing;

  /** Click event handler - using React.MouseEvent for consistency */
  onClick?: (event: React.MouseEvent) => void;
}

/**
 * Text configuration for any component
 */
export interface ITextConfig {
  /** Text content */
  text?: string;

  /** Text variant/style */
  variant?: 'heading' | 'subheading' | 'body' | 'caption' | 'label' | 'placeholder';

  /** Text size */
  size?: ComponentSize;

  /** Text weight */
  weight?: 'light' | 'normal' | 'medium' | 'semibold' | 'bold';

  /** Text color */
  color?: string;

  /** Text alignment */
  align?: 'left' | 'center' | 'right' | 'justify';

  /** Whether to truncate text */
  truncate?: boolean;

  /** Maximum number of lines */
  maxLines?: number;

  /** Whether text is selectable */
  selectable?: boolean;

  /** Custom formatter function */
  formatter?: (text: string) => string;
}

/**
 * Display configuration for any component
 */
export interface IDisplayConfig {
  /** Primary value to display */
  value?: number | string;

  /** Label text */
  label?: string;

  /** Description text */
  description?: string;

  /** Placeholder text */
  placeholder?: string;

  /** Component variant */
  variant?: ComponentVariant;

  /** Component size */
  size?: ComponentSize;

  /** Whether to show label */
  showLabel?: boolean;

  /** Whether to show description */
  showDescription?: boolean;

  /** Whether to show placeholder */
  showPlaceholder?: boolean;

  /** Custom value formatter */
  formatValue?: (value: number | string) => string;

  /** Custom label formatter */
  formatLabel?: (label: string) => string;

  /** Custom description formatter */
  formatDescription?: (description: string) => string;
}

/**
 * Badge configuration for any component
 */
export interface IBadgeConfig {
  /** Badge text */
  text?: string | number;

  /** Badge variant */
  variant?: ComponentVariant;

  /** Badge size */
  size?: ComponentSize;

  /** Badge position */
  position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';

  /** Whether to show badge */
  show?: boolean;

  /** Maximum value to display (for numbers) */
  max?: number;

  /** Whether to show zero values */
  showZero?: boolean;

  /** Badge color override */
  color?: string;

  /** Badge background color */
  backgroundColor?: string;

  /** Click handler for badge */
  onClick?: () => void;
}

/**
 * Image configuration for any component
 */
export interface IImageConfig {
  /** Image source */
  src?: string;

  /** Alt text for accessibility */
  alt?: string;

  /** Image width */
  width?: string | number;

  /** Image height */
  height?: string | number;

  /** Image fit/cover behavior */
  fit?: 'cover' | 'contain' | 'fill' | 'none' | 'scale-down';

  /** Image shape */
  shape?: 'square' | 'circle' | 'rounded';

  /** Whether to show placeholder while loading */
  showPlaceholder?: boolean;

  /** Placeholder text or component */
  placeholder?: string | ReactNode;

  /** Whether to show error state on load failure */
  showError?: boolean;

  /** Error text or component */
  error?: string | ReactNode;

  /** Whether image is lazy loaded */
  lazy?: boolean;

  /** Click handler for image */
  onClick?: () => void;
}

/**
 * Progress configuration for any component
 */
export interface IProgressConfig {
  /** Current progress value (0-100) */
  value?: number;

  /** Maximum progress value */
  max?: number;

  /** Whether to show progress text */
  showText?: boolean;

  /** Progress text format */
  textFormat?: 'percentage' | 'fraction' | 'custom';

  /** Custom text formatter */
  formatText?: (value: number, max: number) => string;

  /** Progress variant */
  variant?: ComponentVariant;

  /** Progress size */
  size?: ComponentSize;

  /** Whether progress is animated */
  animated?: boolean;

  /** Whether to show stripes */
  striped?: boolean;

  /** Progress color */
  color?: string;

  /** Background color */
  backgroundColor?: string;

  /** Callback when progress changes */
  onProgressChange?: (value: number) => void;
}
