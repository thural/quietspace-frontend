/**
 * Image Component Interface
 * 
 * Defines the contract for the Image component with enterprise-grade
 * functionality including theme integration and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { ReactNode, RefObject } from 'react';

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
 * Image component props interface
 */
export interface IImageProps extends Omit<BaseComponentProps, 'ref' | 'id'> {
  /** Image source URL */
  src?: string;
  /** Alt text for accessibility */
  alt?: string;
  /** Image width */
  width?: string | number;
  /** Image height */
  height?: string | number;
  /** Border radius */
  radius?: string;
  /** Object fit property */
  fit?: 'cover' | 'contain' | 'fill' | 'none' | 'scale-down';
  /** Additional CSS styles */
  style?: React.CSSProperties;
  /** Ref for DOM access */
  ref?: RefObject<HTMLImageElement>;
  /** Unique identifier */
  id?: string;
}
