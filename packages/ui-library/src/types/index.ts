/**
 * UI Library Shared Types
 * 
 * Common type definitions used across the UI library components
 */

import { ReactNode } from 'react';

/**
 * Generic wrapper component props with ref forwarding
 */
export interface GenericWrapperWithRef {
  /** Child elements to render */
  children?: ReactNode;
  /** Ref forwarding */
  forwardedRef?: React.Ref<HTMLElement>;
  /** Additional CSS class name */
  className?: string;
  /** Test ID for testing */
  testId?: string;
}

/**
 * Base component props interface
 */
export interface BaseComponentProps {
  /** Additional CSS class name */
  className?: string;
  /** Test ID for testing */
  testId?: string;
  /** Whether the component is disabled */
  disabled?: boolean;
}

/**
 * Base component state interface
 */
export interface BaseComponentState {
  /** Whether the component is loading */
  loading?: boolean;
  /** Error message */
  error?: string;
}
