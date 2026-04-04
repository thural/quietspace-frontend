/**
 * Complete Dropdown Component Interface
 * 
 * Unified interface combining all dropdown capabilities
 * for maximum flexibility and reusability.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type { IBaseDropdownProps } from './IDropdown.base';
import type { IInteractiveDropdownProps } from './IDropdown.interactive';

/**
 * Complete Dropdown component interface
 * Combines all dropdown capabilities
 */
export interface IDropdownProps extends 
    IBaseDropdownProps,
    IInteractiveDropdownProps {
    // Complete dropdown with all capabilities
}

// Re-export base and interactive interfaces for convenience
export type { IBaseDropdownProps } from './IDropdown.base';
export type { IInteractiveDropdownProps } from './IDropdown.interactive';
