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
import { BaseComponentProps } from '../../../types';
import { ThemeTokens } from '@quiet-space/core-theming';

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
  /** Ref for DOM access */
  ref?: RefObject<HTMLImageElement>;
  /** Theme object for token access (required for enterprise consistency) */
  theme: ThemeTokens;
  /** Error handler for image loading failures */
  onError?: (event: React.SyntheticEvent<HTMLImageElement>) => void;
  /** Load handler for successful image loading */
  onLoad?: (event: React.SyntheticEvent<HTMLImageElement>) => void;
}
