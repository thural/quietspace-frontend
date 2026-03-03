import { ReactNode } from 'react';
import { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Space Size
 */
export type SpaceSize = number | string;

/**
 * Space Direction
 */
export type SpaceDirection = 'horizontal' | 'vertical' | 'both';

/**
 * Space Props Interface
 */
export interface ISpaceProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Space size */
  size?: SpaceSize;
  
  /** Space direction */
  direction?: SpaceDirection;
  
  /** Space wrap */
  wrap?: boolean;
  
  /** Space align */
  align?: 'start' | 'center' | 'end' | 'stretch' | 'baseline';
  
  /** Space justify */
  justify?: 'start' | 'center' | 'end' | 'between' | 'around' | 'evenly';
  
  /** Space split */
  split?: ReactNode;
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** Children elements */
  children?: ReactNode;
}

/**
 * Space State Interface
 */
export interface ISpaceState {
  /** Current loading state */
  isLoading: boolean;
  /** Component mounted state */
  mounted: boolean;
  /** Error state */
  error?: Error | null;
  /** Error info */
  errorInfo?: any;
}
