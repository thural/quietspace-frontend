/**
 * Text Component Interface
 * 
 * Defines the contract for the Text component with enterprise-grade
 * typography functionality including variants, styling, and accessibility.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import React from 'react';
import { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Base component props interface
 */
export interface IBaseComponentProps {
  /** CSS class name */
  className?: string;
  /** Test ID for testing */
  testId?: string;
  /** HTML ID */
  id?: string;
  /** Click handler */
  onClick?: (event: React.MouseEvent) => void;
  /** Inline styles */
  style?: React.CSSProperties;
  /** Children */
  children?: React.ReactNode;
}

/**
 * Text component props interface
 */
export interface ITextProps extends IBaseComponentProps {
  /** Typography variant for predefined styles */
  variant?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'body1' | 'body2' | 'caption' | 'overline';
  /** Font size */
  size?: string | number;
  /** Font weight */
  weight?: 'thin' | 'light' | 'normal' | 'medium' | 'semibold' | 'bold' | 'extrabold' | 'black';
  /** Text color */
  color?: string;
  /** Line height */
  lineHeight?: string | number;
  /** Letter spacing */
  letterSpacing?: string | number;
  /** Text alignment */
  textAlign?: 'left' | 'center' | 'right' | 'justify';
  /** Text transformation */
  textTransform?: 'none' | 'capitalize' | 'uppercase' | 'lowercase';
  /** Text decoration */
  textDecoration?: 'none' | 'underline' | 'overline' | 'line-through';
  /** Font family */
  fontFamily?: string;
  /** Text truncation */
  truncate?: 'end' | 'start' | boolean;
  /** Line clamp for multiline truncation */
  lineClamp?: number;
  /** HTML element to render */
  as?: 'p' | 'span' | 'div' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
  /** Theme tokens object */
  theme?: ThemeTokens;
}
