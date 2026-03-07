/**
 * Unified CheckBox Component Interface
 * 
 * Revolutionary atomic interface with complete generalized patterns
 * for maximum code reuse and SOLID compliance.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type { ChangeEvent } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { IBaseCheckBoxProps, CheckBoxSize, ICheckBoxStyleConfig } from './ICheckBox.base';
import type { IInteractiveCheckBoxProps, ICheckBoxValidationResult, ICheckBoxAnalyticsData } from './ICheckBox.interactive';

/**
 * Unified CheckBox Component Props - Complete Functionality
 * Combines all atomic interfaces with conflict resolution
 * 
 * PERFECT: Extends all atomic interfaces with conflict resolution
 * - IBaseCheckBoxProps: All display functionality
 * - IInteractiveCheckBoxProps: All interaction functionality
 * - Conflict resolution: Proper type merging
 */
export interface ICheckBoxProps extends
  IBaseCheckBoxProps,
  Omit<IInteractiveCheckBoxProps, keyof IBaseCheckBoxProps> {
  // Inherits ALL display functionality from IBaseCheckBoxProps
  // Inherits ALL interaction functionality from IInteractiveCheckBoxProps
  // Conflicts resolved with Omit
}

/**
 * Legacy CheckBox Props Interface - Backward Compatibility
 * Maintains old interface for existing code
 */
export interface ILegacyCheckBoxProps {
  /** The value to be returned when checked */
  value?: string;
  /** Change event handler */
  onChange?: (event: ChangeEvent<HTMLInputElement>) => void;
  /** Size variant of checkbox */
  size?: CheckBoxSize;
  /** Whether to checkbox is disabled */
  disabled?: boolean;
  /** Whether to checkbox is in error state */
  error?: boolean;
  /** Whether to checkbox is checked */
  checked?: boolean;
  /** Theme tokens injection - REQUIRED for enterprise consistency */
  theme: ThemeTokens;
  /** Additional CSS class name */
  className?: string;
  /** Test ID for testing */
  testId?: string;
}

/**
 * Enhanced CheckBox component state interface
 * Includes all state from container and pure components
 */
export interface ICheckBoxState {
  /** Internal checked state */
  checked: boolean;
  /** Whether component is focused */
  isFocused: boolean;
  /** Component mounted state */
  mounted: boolean;
  /** Validation state */
  hasError: boolean;
  /** Validation error message */
  errorMessage?: string;
  /** Validation validity */
  isValid: boolean;
  /** Whether validation was triggered */
  validationTriggered: boolean;
}

/**
 * CheckBox component methods interface
 * Public API methods for external control
 */
export interface ICheckBoxMethods {
  /** Get current focus state */
  getFocusState(): boolean;

  /** Get current validation state */
  getValidationState(): { isValid: boolean; hasError: boolean; errorMessage?: string };

  /** Focus checkbox */
  focus(): void;

  /** Blur checkbox */
  blur(): void;

  /** Get checkbox value */
  getValue(): boolean;

  /** Set checkbox value */
  setValue(checked: boolean): void;

  /** Reset checkbox */
  reset(): void;

  /** Get accessibility label */
  getAccessibilityLabel(): string;
}

// Legacy exports for backward compatibility
export type CheckBoxProps = ILegacyCheckBoxProps;
