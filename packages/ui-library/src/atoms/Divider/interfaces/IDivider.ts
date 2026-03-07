/**
 * Unified Divider Component Interface
 * 
 * Revolutionary atomic interface with complete generalized patterns
 * for maximum code reuse and SOLID compliance.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { IBaseDividerProps, DividerVariant, DividerSize, DividerLabelPosition } from './IDivider.base';
import type { IInteractiveDividerProps } from './IDivider.interactive';

/**
 * Unified Divider Component Props - Complete Functionality
 * Combines all atomic interfaces with conflict resolution
 * 
 * PERFECT: Extends all atomic interfaces with conflict resolution
 * - IBaseDividerProps: All display functionality
 * - IInteractiveDividerProps: All interaction functionality
 * - Conflict resolution: Proper type merging
 */
export interface IDividerProps extends
  IBaseDividerProps,
  Omit<IInteractiveDividerProps, keyof IBaseDividerProps> {
  // Inherits ALL display functionality from IBaseDividerProps
  // Inherits ALL interaction functionality from IInteractiveDividerProps
  // Conflicts resolved with Omit
}

/**
 * Legacy Divider Props Interface - Backward Compatibility
 * Maintains the old interface for existing code
 */
export interface ILegacyDividerProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;

  /** Divider orientation */
  orientation?: 'horizontal' | 'vertical';

  /** Divider variant */
  variant?: DividerVariant;

  /** Divider thickness */
  thickness?: number;

  /** Divider length */
  length?: string | number;

  /** Divider color */
  color?: string;

  /** Show label/text */
  label?: string;

  /** Label position */
  labelPosition?: DividerLabelPosition;

  /** Label spacing */
  labelSpacing?: string | number;

  /** Divider size */
  size?: DividerSize;

  /** Is decorative only */
  decorative?: boolean;

  /** Custom CSS class name */
  className?: string;

  /** Test ID for testing */
  testId?: string;

  /** On click handler */
  onClick?: (event: React.MouseEvent<HTMLDivElement>) => void;
}

/**
 * Divider State Interface
 */
export interface IDividerState {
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
export type DividerProps = ILegacyDividerProps;
