/**
 * Avatar Component Interface
 * 
 * Defines the contract for the Avatar component with enterprise-grade
 * functionality including theme integration and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { ReactNode, RefObject } from 'react';
import { BaseComponentProps } from '../../../utils/types';
import { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Component size type
 */
export type ComponentSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

/**
 * Avatar component props interface
 */
export interface IAvatarProps extends Omit<BaseComponentProps, 'ref' | 'id'> {
  /** Image source URL */
  src?: string;
  /** Alt text for accessibility */
  alt?: string;
  /** Avatar size */
  size?: string | number | ComponentSize;
  /** Border radius customization */
  radius?: string;
  /** Background color for placeholder */
  color?: string;
  /** Avatar shape variant */
  variant?: 'circle' | 'square' | 'rounded';
  /** Children to display as fallback */
  children?: ReactNode;
  /** Ref for DOM access */
  ref?: RefObject<HTMLDivElement>;
  /** Unique identifier */
  id?: string;
  /** Theme object for token access */
  theme: ThemeTokens;
}
