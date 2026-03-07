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
import { BaseComponentProps, UIComponentSize } from '../../../utils/types';
import { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Base component props interface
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
  size?: string | number | UIComponentSize;
  /** Visibility state */
  visible?: boolean;
  /** Ref for DOM access */
  ref?: React.RefObject<HTMLDivElement>;
  /** Unique identifier */
  id?: string;
}
