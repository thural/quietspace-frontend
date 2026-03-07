/**
 * Unified Progress Component Interface
 * 
 * Revolutionary atomic interface with complete generalized patterns
 * for maximum code reuse and SOLID compliance.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type { IBaseProgressProps } from './IProgress.base';
import type { IInteractiveProgressProps } from './IProgress.interactive';

/**
 * Unified Progress Component Props - Complete Progress Functionality
 * 
 * REVOLUTIONARY: Combines all atomic interfaces for complete progress functionality
 * - IBaseProgressProps: All display functionality including basic progress rendering
 * - IInteractiveProgressProps: All interaction functionality including event handling
 * - Enhanced features: Additional production-ready properties for advanced functionality
 * 
 * PERFECT: Single interface with complete functionality while maintaining atomic separation
 */
export interface IProgressProps extends
  IBaseProgressProps,
  IInteractiveProgressProps {
  // Inherits ALL display functionality from IBaseProgressProps
  // Inherits ALL interaction functionality from IInteractiveProgressProps

  // Enhanced production features
  /** Progress value (0-max) - overrides percent for compatibility */
  value?: number;

  /** Maximum progress value */
  max?: number;

  /** Progress bar color override */
  color?: string;

  /** Progress position */
  position?: 'static' | 'absolute' | 'fixed';

  /** Border radius override */
  borderRadius?: string | number;

  /** Enhanced label format */
  labelFormat?: 'percentage' | 'fraction' | 'value' | 'custom';

  /** Custom label formatter function */
  labelFormatter?: (value: number, max: number, percentage: number) => string;

  /** Accessibility label override */
  ariaLabel?: string;
}

/**
 * Legacy Progress Props Interface - Backward Compatibility
 * 
 * DEPRECATED: Use IProgressProps instead
 * Maintained for backward compatibility with existing code
 * 
 * @deprecated Use IProgressProps instead
 */
export interface ProgressProps extends IProgressProps {
  // Legacy interface extends unified interface for perfect backward compatibility
}

/**
 * Progress Component Types
 * 
 * Type exports for external usage and tree-shaking optimization
 */
export type {
  ProgressVariant,
  ProgressSize,
  ProgressType,
  ProgressStatus,
  ProgressShape,
  IBaseProgressProps
} from './IProgress.base';

/**
 * Progress Interface Types
 * 
 * Interface exports for external usage and tree-shaking optimization
 */
export type {
  IInteractiveProgressProps
} from './IProgress.interactive';
