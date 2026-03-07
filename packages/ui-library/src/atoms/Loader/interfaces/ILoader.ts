/**
 * Loader Component Interface
 * 
 * Defines the contract for the Loader component with enterprise-grade
 * functionality including theme integration and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { ReactNode } from 'react';
import { BaseComponentProps as IBaseComponentProps } from '../../../utils/types';
import { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Component size type
 */
export type ComponentSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

/**
 * Loader color type
 */
export type LoaderColor = 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info';

/**
 * Loader component props interface
 */
export interface ILoaderProps extends Omit<IBaseComponentProps, 'ref' | 'id'> {
  /** Loader size */
  size?: string | number | ComponentSize;
  /** Loader color */
  color?: LoaderColor;
  /** Loader variant */
  variant?: 'spinner' | 'dots' | 'pulse' | 'bars' | ComponentSize;
  /** Border width */
  borderWidth?: string;
  /** Ref for DOM access */
  ref?: React.RefObject<HTMLDivElement>;
  /** Unique identifier */
  id?: string;
}
