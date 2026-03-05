/**
 * Dropdown Component Export - Revolutionary Atomic Architecture
 * 
 * Revolutionary barrel export for atomic Dropdown components following
 * enterprise-grade class-based architecture patterns with maximum code reuse.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

// Revolutionary atomic components - Tree-shakable exports
export { default as BaseDropdown } from './Dropdown.base';
export { default as InteractiveDropdown } from './Dropdown.interactive';

// Revolutionary atomic interfaces - Single Responsibility Principle
export type { 
    IBaseDropdownProps, 
    DropdownVariant, 
    DropdownSize, 
    DropdownPosition,
    DropdownTrigger 
} from './interfaces/IDropdown.base';
export type { IInteractiveDropdownProps } from './interfaces/IDropdown.interactive';
