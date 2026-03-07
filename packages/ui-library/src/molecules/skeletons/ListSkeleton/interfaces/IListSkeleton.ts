/**
 * List Skeleton Component Interface
 * 
 * Defines the contract for the ListSkeleton molecule with enterprise-grade
 * functionality including theme integration and variant support.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { ReactNode } from 'react';
import { IBaseComponentProps } from '../../../../shared/base/BaseClassComponent';
import { ThemeTokens } from '@quiet-space/core-theming';

/**
 * List Skeleton variant types
 */
export type ListSkeletonVariant = 'default' | 'card' | 'table' | 'feed';

/**
 * List Skeleton Props Interface
 */
export interface IListSkeletonProps extends Omit<IBaseComponentProps, 'ref' | 'id'> {
  /** Number of skeleton items to display */
  count?: number;
  /** Skeleton variant for different list types */
  variant?: ListSkeletonVariant;
  /** Number of lines per item */
  linesPerItem?: number;
  /** Show header skeleton */
  showHeader?: boolean;
  /** Show footer skeleton */
  showFooter?: boolean;
  /** Item height for consistent sizing */
  itemHeight?: string | number;
  /** Show avatar/image skeleton */
  showImage?: boolean;
  /** Show action buttons skeleton */
  showActions?: boolean;
  /** Custom className for skeleton items */
  itemClassName?: string;
  /** Custom className for header skeleton */
  headerClassName?: string;
  /** Custom className for content skeleton */
  contentClassName?: string;
  /** Theme object for token access */
  theme?: ThemeTokens;
  /** Test ID for testing */
  testId?: string;
  /** Custom skeleton renderer */
  customSkeleton?: (index: number) => ReactNode;
}
