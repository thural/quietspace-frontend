/**
 * Title Component Interface
 * 
 * Defines the contract for the Title component with enterprise-grade
 * typography functionality including variants, styling, and accessibility.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import * as React from 'react';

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
 * Title component props interface
 */
export interface ITitleProps extends IBaseComponentProps {
  /** Typography variant for predefined styles */
  variant?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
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
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'div' | 'span';
  /** Theme tokens object - required for proper styling */
  theme: import('@quiet-space/core-theming').ThemeTokens;
}
