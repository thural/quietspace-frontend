/**
 * Dropdown Component Re-Export Compatibility Layer
 * 
 * Provides backward compatibility for Dropdown component
 * by re-exporting from UI-Library with legacy support.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

// Re-export Dropdown from UI-Library
export { default as Dropdown } from '@quiet-space/ui-library/src/molecules/Dropdown';

// Re-export all types for backward compatibility
export type { 
    IDropdownProps,
    IBaseDropdownProps,
    IInteractiveDropdownProps,
    DropdownVariant,
    DropdownPosition,
    DropdownTrigger,
    IDropdownOption,
    IDropdownGroup
} from '@quiet-space/ui-library/src/molecules/Dropdown';

// Legacy exports for existing code
export type { IComboMenu } from '../features/feed/presentation/interfaces/componentInterfaces';
