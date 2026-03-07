/**
 * CenterContainer Component Interface
 * 
 * Defines the contract for the CenterContainer component with enterprise-grade
 * layout functionality including theme integration and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { ThemeTokens } from '@quiet-space/core-theming';
import { ReactNode } from 'react';

/**
 * Base component props interface
 */
export interface BaseComponentProps {
  /** Theme object for styling */
  theme?: ThemeTokens;
  /** Additional CSS class name */
  className?: string;
  /** Test ID for testing */
  testId?: string;
  /** Element ID */
  id?: string;
}

/**
 * CenterContainer component props interface
 */
export interface ICenterContainerProps extends BaseComponentProps {
  /** Container variant for different layout behaviors */
  variant?: 'default' | 'fullscreen' | 'inline';
  /** Children to render */
  children?: ReactNode;
}
