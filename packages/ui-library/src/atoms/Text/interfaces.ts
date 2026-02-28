/**
 * Consolidated Text Component Interfaces
 * 
 * Unified TypeScript interfaces for the Text component with enterprise-grade
 * typography functionality including variants, styling, and accessibility.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */

import * as React from 'react';
import { ThemeTokens } from '@quiet-space/core-theming';
import type { RefObject } from 'react';

/**
 * Text variant options for predefined typography styles
 */
export type TextVariant = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'body1' | 'body2' | 'caption' | 'overline';

/**
 * Text weight options for font weight styling
 */
export type TextWeight = 'thin' | 'light' | 'normal' | 'medium' | 'semibold' | 'bold' | 'extrabold' | 'black';

/**
 * Text alignment options
 */
export type TextAlign = 'left' | 'center' | 'right' | 'justify';

/**
 * Text transformation options
 */
export type TextTransform = 'none' | 'capitalize' | 'uppercase' | 'lowercase';

/**
 * Text decoration options
 */
export type TextDecoration = 'none' | 'underline' | 'overline' | 'line-through';

/**
 * Text truncation options
 */
export type TextTruncate = 'end' | 'start' | boolean;

/**
 * HTML element options for dynamic rendering
 */
export type TextElement = 'p' | 'span' | 'div' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'article' | 'section' | 'aside';

/**
 * Text component state interface for lifecycle management
 */
export interface ITextState {
  /** Whether text has hover state */
  isHovered?: boolean;
  /** Whether text has focus state */
  isFocused?: boolean;
  /** Error information if text rendering fails */
  error?: Error | null;
}

/**
 * Text style configuration options
 */
export interface ITextStyleConfig {
  /** Custom font family override */
  fontFamily?: string;
  /** Custom font size with unit */
  customFontSize?: string;
  /** Custom line height with unit */
  customLineHeight?: string;
  /** Custom letter spacing with unit */
  customLetterSpacing?: string;
  /** Responsive font sizes */
  responsiveSizes?: {
    xs?: string | number;
    sm?: string | number;
    md?: string | number;
    lg?: string | number;
    xl?: string | number;
  };
  /** Text shadow options */
  textShadow?: string;
  /** Word break options */
  wordBreak?: 'normal' | 'break-all' | 'break-word' | 'keep-all';
  /** White space options */
  whiteSpace?: 'normal' | 'nowrap' | 'pre' | 'pre-wrap' | 'pre-line' | 'break-spaces';
}

/**
 * Consolidated Text component props interface
 * 
 * Enterprise-grade typography component with comprehensive styling options
 * and accessibility features.
 */
export interface ITextProps {
  /** Typography variant for predefined styles */
  variant?: TextVariant;
  /** Font size */
  size?: string | number;
  /** Font weight */
  weight?: TextWeight;
  /** Text color using theme tokens or CSS values */
  color?: string;
  /** Line height */
  lineHeight?: string | number;
  /** Letter spacing */
  letterSpacing?: string | number;
  /** Text alignment */
  textAlign?: TextAlign;
  /** Text transformation */
  textTransform?: TextTransform;
  /** Text decoration */
  textDecoration?: TextDecoration;
  /** Font family */
  fontFamily?: string;
  /** Text truncation */
  truncate?: TextTruncate;
  /** Line clamp for multiline truncation */
  lineClamp?: number;
  /** HTML element to render */
  as?: TextElement;
  /** React ref for DOM element access */
  ref?: RefObject<HTMLElement>;
  /** Theme tokens object for styling */
  theme?: ThemeTokens;
  /** CSS class name */
  className?: string;
  /** Test ID for testing */
  testId?: string;
  /** HTML ID */
  id?: string;
  /** Click handler */
  onClick?: (event: React.MouseEvent<HTMLElement>) => void;
  /** Focus handler */
  onFocus?: (event: React.FocusEvent<HTMLElement>) => void;
  /** Blur handler */
  onBlur?: (event: React.FocusEvent<HTMLElement>) => void;
  /** Keyboard handler */
  onKeyDown?: (event: React.KeyboardEvent<HTMLElement>) => void;
  /** Inline styles */
  style?: React.CSSProperties;
  /** Children content */
  children?: React.ReactNode;
  /** Style configuration options */
  styleConfig?: ITextStyleConfig;
  /** ARIA label for accessibility */
  ariaLabel?: string;
  /** ARIA describedby for accessibility */
  ariaDescribedBy?: string;
  /** Whether text is selectable */
  selectable?: boolean;
  /** Whether text is editable */
  editable?: boolean;
  /** Spell check for editable text */
  spellCheck?: boolean;
  /** Auto complete for editable text */
  autoComplete?: string;
  /** Auto correct for editable text */
  autoCorrect?: string;
  /** Auto capitalize for editable text */
  autoCapitalize?: string;
  /** Direction for text */
  dir?: 'ltr' | 'rtl' | 'auto';
  /** Language for text */
  lang?: string;
}

/**
 * Text component theme tokens interface
 */
export interface ITextThemeTokens {
  /** Typography variants with predefined styles */
  variants: {
    h1: { fontSize: string; lineHeight: string; fontWeight: string };
    h2: { fontSize: string; lineHeight: string; fontWeight: string };
    h3: { fontSize: string; lineHeight: string; fontWeight: string };
    h4: { fontSize: string; lineHeight: string; fontWeight: string };
    h5: { fontSize: string; lineHeight: string; fontWeight: string };
    h6: { fontSize: string; lineHeight: string; fontWeight: string };
    body1: { fontSize: string; lineHeight: string; fontWeight: string };
    body2: { fontSize: string; lineHeight: string; fontWeight: string };
    caption: { fontSize: string; lineHeight: string; fontWeight: string };
    overline: { fontSize: string; lineHeight: string; fontWeight: string; letterSpacing: string };
  };
  /** Font weight mappings */
  weights: {
    thin: string;
    light: string;
    normal: string;
    medium: string;
    semibold: string;
    bold: string;
    extrabold: string;
    black: string;
  };
  /** Default colors */
  colors: {
    primary: string;
    secondary: string;
    tertiary: string;
    inverse: string;
    disabled: string;
    error: string;
    warning: string;
    success: string;
    info: string;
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
