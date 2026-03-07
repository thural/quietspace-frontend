/**
 * Base Class Component Types
 * 
 * Type-only exports for BaseClassComponent to avoid JSX issues in .ts files
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import { ThemeTokens } from '@quiet-space/core-theming';
import type { ReactNode } from 'react';
import type { MouseEvent, CSSProperties } from 'react';

/**
 * Base component props for all class-based components
 */
export interface IBaseComponentProps {
  /** CSS class name for styling */
  className?: string;
  /** Child elements to render */
  children?: ReactNode;
  /** Test ID for testing purposes */
  testId?: string;
  /** HTML ID attribute */
  id?: string;
  /** Click event handler */
  onClick?: (event: MouseEvent) => void;
  /** Inline CSS styles */
  style?: CSSProperties;
  /** ARIA label for accessibility */
  'aria-label'?: string;
  /** ARIA role for accessibility */
  role?: string;
  /** Opt-in to make this component an error boundary */
  errorBoundary?: boolean;
}

/**
 * Base component state interface
 */
export interface IBaseComponentState {
  /** Whether component is mounted */
  mounted: boolean;
  /** Whether component has encountered an error */
  hasError?: boolean;
  /** Error object if component has error */
  error?: Error | null;
}

/**
 * Props interface for pure components
 */
export interface IPureComponentProps extends IBaseComponentProps {
  /** Theme object for styling */
  theme?: ThemeTokens;
}
