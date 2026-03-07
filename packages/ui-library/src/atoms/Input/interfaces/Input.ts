/**
 * Unified Input Component Interface
 * 
 * Revolutionary atomic interface with complete generalized patterns
 * for maximum code reuse and SOLID compliance.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type { ThemeTokens } from '@quiet-space/core-theming';
import type { IBaseInputProps } from './IInput.base';
import type { IInteractiveInputProps } from './IInput.interactive';
import type { IValidatedInputProps } from './IInput.validated';
import type { IDataInputProps } from './IInput.data';

/**
 * Unified Input Component Props - Complete Capabilities
 * Combines all atomic interfaces for maximum functionality
 * 
 * REVOLUTIONARY: Complete input with all capabilities
 * - IBaseInputProps: All display functionality
 * - IInteractiveInputProps: All interaction functionality
 * - IValidatedInputProps: All validation functionality
 * - IDataInputProps: All data functionality
 * 
 * Tree-shakable: Import only needed atomic interfaces
 */
export interface IInputProps extends
    IBaseInputProps,
    IInteractiveInputProps,
    IValidatedInputProps,
    IDataInputProps {
    // Inherits ALL functionality from atomic interfaces:
    // - Display: inputVariant, inputType, name, required, readOnly, maxLength, minLength, pattern, autoComplete, autoFocus, multiline, rows, minHeight, startAdornment, endAdornment
    // - State: state, active, disabled, readonly, visible, error, success, warning, info, onStateChange
    // - Accessibility: ariaLabel, ariaDescribedBy, role, tabIndex
    // - Icons: icon, position, size, color, showIcon, spacing, onIconClick
    // - Interaction: All event handlers from generalized interfaces
    // - Validation: All validation logic and error handling
    // - Data: All data fetching and state management
    // - Component-specific: Additional input-specific properties
}

/**
 * Legacy InputProps interface for backward compatibility
 * @deprecated Use IInputProps instead
 */
export interface InputProps extends Omit<IInputProps, 'theme'> {
    theme: ThemeTokens;
}
