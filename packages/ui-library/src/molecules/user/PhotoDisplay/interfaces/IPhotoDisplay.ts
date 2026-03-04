/**
 * PhotoDisplay Component Interface
 * 
 * Defines contract for PhotoDisplay component with enterprise-grade
 * photo rendering functionality including base64 encoding and fallback states.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { ReactNode } from 'react';
import { IBaseComponentProps, IBaseComponentState } from '../../../base/BaseClassComponent';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Photo response interface for image data
 */
export interface IPhotoResponse {
  /** Photo name/identifier */
  name?: string;
  /** MIME type of the photo */
  type: string;
  /** Base64 encoded photo data */
  data: string;
}

/**
 * PhotoDisplay component props interface
 */
export interface IPhotoDisplayProps extends IBaseComponentProps {
  /** Photo response object containing image data */
  photoResponse?: IPhotoResponse | null;
  /** Additional CSS classes */
  className?: string;
  /** Test ID for testing */
  testId?: string;
  /** Theme tokens object (required) */
  theme: ThemeTokens;
}

/**
 * PhotoDisplay component internal state interface
 */
export interface IPhotoDisplayState extends IBaseComponentState {
  /** Processed photo data URL or null if unavailable */
  photoData: string | null;
}
