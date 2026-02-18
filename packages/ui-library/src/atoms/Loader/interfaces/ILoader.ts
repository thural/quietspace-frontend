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

/**
 * Component size type
 */
export type ComponentSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

/**
 * Loader component props interface
 */
export interface ILoaderProps extends IBaseComponentProps {
  /** Theme object for styling */
  theme?: any;
  /** Additional CSS class name */
  className?: string;
  /** Test ID for testing */
  testId?: string;
}

/**
 * Loader component props interface
 */
export interface ILoaderProps extends Omit<IBaseComponentProps, 'ref' | 'id'> {
  /** Loader size */
  size?: string | number | ComponentSize;
  /** Loader color */
  color?: string;
  /** Loader variant */
  variant?: ComponentSize;
  /** Border width */
  borderWidth?: string;
  /** Ref for DOM access */
  ref?: React.RefObject<HTMLDivElement>;
  /** Unique identifier */
  id?: string;
  /** Theme object for token access */
  theme?: any;
}
