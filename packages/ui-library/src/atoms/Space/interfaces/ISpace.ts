/**
 * Unified Space Component Interface
 * 
 * Revolutionary atomic interface with complete generalized patterns
 * for maximum code reuse and SOLID compliance.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { IBaseSpaceProps, SpaceSize, SpaceDirection, SpaceAlign, SpaceJustify } from './ISpace.base';
import type { IInteractiveSpaceProps } from './ISpace.interactive';

/**
 * Unified Space Component Props - Complete Functionality
 * Combines all atomic interfaces with conflict resolution
 * 
 * PERFECT: Extends all atomic interfaces with conflict resolution
 * - IBaseSpaceProps: All display functionality
 * - IInteractiveSpaceProps: All interaction functionality
 * - Conflict resolution: Proper type merging
 */
export interface ISpaceProps extends
  IBaseSpaceProps,
  Omit<IInteractiveSpaceProps, keyof IBaseSpaceProps> {
  // Inherits ALL display functionality from IBaseSpaceProps
  // Inherits ALL interaction functionality from IInteractiveSpaceProps
  // Conflicts resolved with Omit
}

/**
 * Legacy Space Props Interface - Backward Compatibility
 * Maintains the old interface for existing code
 */
export interface ILegacySpaceProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;

  /** Space size */
  size?: SpaceSize;

  /** Space direction */
  direction?: SpaceDirection;

  /** Space wrap */
  wrap?: boolean;

  /** Space align */
  align?: SpaceAlign;

  /** Space justify */
  justify?: SpaceJustify;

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

// Legacy exports for backward compatibility
export type SpaceProps = ILegacySpaceProps;
