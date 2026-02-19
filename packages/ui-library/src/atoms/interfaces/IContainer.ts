/**
 * Container Component Interface
 * 
 * Defines the contract for the Container component with enterprise-grade
 * layout functionality including variants, spacing, and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { RefObject } from 'react';

/**
 * Container component props interface
 */
export interface IContainerProps {
  /** Container variant for different layout behaviors */
  variant?: 'default' | 'centered' | 'fluid' | 'constrained';
  /** Container size for responsive design */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  /** Container padding */
  padding?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | string;
  /** Container margin */
  margin?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | string;
  /** Ref forwarded to container element */
  ref?: RefObject<HTMLDivElement>;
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
  /** Test ID for testing */
  testId?: string;
  /** CSS class */
  className?: string;
  /** HTML id */
  id?: string;
  /** Children */
  children?: React.ReactNode;
}

/**
 * Container component state interface
 */
export interface IContainerState {
  // No additional state needed for this component
}
