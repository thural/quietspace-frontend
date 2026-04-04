/**
 * Interactive Dropdown Component Interface
 * 
 * Extends base dropdown with comprehensive interaction patterns
 * for maximum reusability across different contexts.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type { ReactNode } from 'react';
import type {
    IClickInteractionConfig
} from '../../../shared/interfaces/component-patterns';
import type { IBaseDropdownProps, IDropdownOption } from './IDropdown.base';

/**
 * Interactive Dropdown component interface
 * Extends base dropdown with interaction patterns
 */
export interface IInteractiveDropdownProps extends
    IBaseDropdownProps,
    IClickInteractionConfig {
    /** Dropdown open handler */
    onOpen?: () => void;
    /** Dropdown close handler */
    onClose?: () => void;
    /** Dropdown change handler */
    onChange?: (value: string | number | (string | number)[], option: IDropdownOption | IDropdownOption[]) => void;
    /** Dropdown search handler */
    onSearch?: (searchTerm: string) => void;
    /** Dropdown clear handler */
    onClear?: () => void;
    /** Dropdown select all handler */
    onSelectAll?: () => void;
    /** Dropdown option render */
    optionRender?: (option: IDropdownOption, index: number) => ReactNode;
    /** Dropdown group render */
    groupRender?: (group: IDropdownGroup, index: number) => ReactNode;
    /** Dropdown trigger render */
    triggerRender?: (selectedOption: IDropdownOption | IDropdownOption[] | null, isOpen: boolean) => ReactNode;
    /** Keyboard navigation support */
    keyboardNavigation?: boolean;
}
