/**
 * Skeleton Component Interface
 * 
 * Defines the contract for the Skeleton component with enterprise-grade
 * functionality including theme integration and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { ReactNode } from 'react';

/**
 * Component size variants
 */
export type ComponentSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

/**
 * Base component props interface
 */
export interface BaseComponentProps {
  /** Theme object for styling */
  theme?: any;
  /** Additional CSS class name */
  className?: string;
  /** Test ID for testing */
  testId?: string;
}

/**
 * Skeleton component props interface
 */
export interface ISkeletonProps extends Omit<BaseComponentProps, 'ref' | 'id'> {
  /** Skeleton width */
  width?: string | number;
  /** Skeleton height */
  height?: string | number;
  /** Border radius */
  radius?: string;
  /** Skeleton variant */
  variant?: 'text' | 'rectangular' | 'circular';
  /** Skeleton size */
  size?: ComponentSize;
  /** Visibility state */
  visible?: boolean;
  /** Ref for DOM access */
  ref?: React.RefObject<HTMLDivElement>;
  /** Unique identifier */
  id?: string;
  /** Theme object for token access */
  theme?: any;
}
