/**
 * Container Component Interface
 * 
 * Defines the contract for the Container component with enterprise-grade
 * layout functionality including variants, spacing, and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import * as React from 'react';
import { BaseComponentProps } from '../../components/types';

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
}

/**
 * Layout props interface
 */
export interface LayoutProps {
  /** Component size */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
}

/**
 * Container component props interface
 */
export interface IContainerProps extends BaseComponentProps, LayoutProps {
  /** Children */
  children?: React.ReactNode;
  /** Container variant for different layout behaviors */
  variant?: 'default' | 'centered' | 'fluid' | 'constrained';
  /** Container size for responsive design */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  /** Container padding */
  padding?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | string;
  /** Container margin */
  margin?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | string;
  /** Ref forwarded to container element */
  ref?: React.RefObject<HTMLDivElement>;
  /** Maximum width for constrained variant */
  maxWidth?: string;
  /** Minimum width */
  minWidth?: string;
  /** Full height */
  fullHeight?: boolean;
  /** Vertical alignment */
  verticalAlign?: 'top' | 'center' | 'bottom' | 'stretch';
  /** Horizontal alignment */
  horizontalAlign?: 'left' | 'center' | 'right' | 'stretch';
  /** Enable overflow handling */
  overflow?: 'visible' | 'hidden' | 'scroll' | 'auto';
  /** Background color */
  backgroundColor?: string;
  /** Border radius */
  borderRadius?: string;
  /** Box shadow */
  boxShadow?: string;
  /** Custom CSS class */
  containerClassName?: string;
  /** Render as different HTML element for semantic HTML */
  as?: React.ElementType;
}
