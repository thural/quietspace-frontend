/**
 * Base Component Pattern Interfaces
 * 
 * Reusable interfaces for fundamental component patterns
 * that can be applied across any similar components.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import type { ReactNode } from 'react';

/**
 * Base component props - fundamental properties for any component
 */
export interface IBaseComponentProps {
  /** Unique identifier for the component */
  id?: string;
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing purposes */
  testId?: string;
  
  /** Component children */
  children?: ReactNode;
}

/**
 * Themed component props - components that require theme integration
 */
export interface IThemedComponentProps extends IBaseComponentProps {
  /** Theme tokens object - required for enterprise consistency */
  theme: any; // Using any to avoid circular dependency with ThemeTokens
}

/**
 * Display component props - components that show data
 */
export interface IDisplayComponentProps extends IThemedComponentProps {
  /** Primary value to display */
  value?: number | string;
  
  /** Label text */
  label?: string;
  
  /** Description text */
  description?: string;
}

/**
 * Interactive component props - components that handle user interactions
 */
export interface IInteractiveComponentProps extends IBaseComponentProps {
  /** Click handler */
  onClick?: () => void;
  
  /** Whether component is disabled */
  disabled?: boolean;
  
  /** Whether component is in loading state */
  isLoading?: boolean;
  
  /** Tooltip text */
  tooltip?: string;
}
