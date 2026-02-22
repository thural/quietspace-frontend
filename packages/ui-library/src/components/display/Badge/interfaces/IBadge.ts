/**
 * Badge Component Interface
 * 
 * Defines the contract for the Badge component with enterprise-grade
 * functionality including theme integration and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { ReactNode } from 'react';
import { BaseComponentProps, ComponentSize } from '../../../types';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Badge component props interface
 */
export interface IBadgeProps extends BaseComponentProps {
  /** Badge content */
  children: ReactNode;
  /** Badge variant style */
  variant?: 'filled' | 'outline' | 'light';
  /** Badge color */
  color?: string;
  /** Badge size */
  size?: ComponentSize;
  /** Left section content */
  leftSection?: ReactNode;
  /** Right section content */
  rightSection?: ReactNode;
  /** Theme object for token access */
  theme?: ThemeTokens;
}
