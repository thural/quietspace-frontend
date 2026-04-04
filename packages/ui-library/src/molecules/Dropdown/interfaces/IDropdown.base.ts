/**
 * Base Dropdown Component Interface
 * 
 * Revolutionary atomic interface with complete generalized patterns
 * for maximum code reuse and SOLID compliance.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type { ComponentSize } from '../../../utils/types';
import type { ReactNode } from 'react';
import type {
    IPureComponentProps
} from '../../../shared/base/BaseClassComponent.types';
import type {
    IDisplayConfig,
    IStateConfig,
    ILoadingConfig,
    IAccessibilityConfig,
    IIconConfig,
    IClickInteractionConfig,
    IEventHandlers
} from '../../../shared/interfaces/component-patterns';

/**
 * Dropdown variant options
 */
export type DropdownVariant = 'default' | 'primary' | 'secondary' | 'outline' | 'ghost';

/**
 * Dropdown position options
 */
export type DropdownPosition = 'bottom-left' | 'bottom-right' | 'top-left' | 'top-right';

/**
 * Dropdown trigger options
 */
export type DropdownTrigger = 'click' | 'hover' | 'context';

/**
 * Dropdown option interface
 */
export interface IDropdownOption {
    /** Option value */
    value: string | number;
    /** Option label */
    label: ReactNode;
    /** Option is disabled */
    disabled?: boolean;
    /** Option is selected */
    selected?: boolean;
    /** Option icon */
    icon?: ReactNode;
    /** Option description */
    description?: ReactNode;
    /** Option group */
    group?: string;
    /** Option custom data */
    data?: any;
}

/**
 * Dropdown group interface
 */
export interface IDropdownGroup {
    /** Group label */
    label: ReactNode;
    /** Group options */
    options: IDropdownOption[];
    /** Group is disabled */
    disabled?: boolean;
}

/**
 * Base Dropdown component interface
 * Extends IPureComponentProps with dropdown-specific functionality
 */
export interface IBaseDropdownProps extends
    IPureComponentProps,
    IStateConfig,
    ILoadingConfig,
    IAccessibilityConfig {
    /** Dropdown options */
    options?: IDropdownOption[];
    /** Dropdown groups */
    groups?: IDropdownGroup[];
    /** Dropdown placeholder */
    placeholder?: string;
    /** Dropdown value */
    value?: string | number | (string | number)[];
    /** Dropdown default value */
    defaultValue?: string | number | (string | number)[];
    /** Dropdown variant for visual styling */
    variant?: DropdownVariant;
    /** Dropdown size for responsive design */
    size?: ComponentSize;
    /** Dropdown is disabled */
    disabled?: boolean;
    /** Dropdown is loading */
    loading?: boolean;
    /** Dropdown is read-only */
    readOnly?: boolean;
    /** Dropdown is clearable */
    clearable?: boolean;
    /** Dropdown is searchable */
    searchable?: boolean;
    /** Dropdown is multi-select */
    multi?: boolean;
    /** Dropdown trigger type */
    trigger?: DropdownTrigger;
    /** Dropdown position */
    position?: DropdownPosition;
    /** Dropdown max height */
    maxHeight?: string | number;
    /** Dropdown max width */
    maxWidth?: string | number;
    /** Dropdown show arrow */
    showArrow?: boolean;
    /** Dropdown custom trigger */
    triggerElement?: ReactNode;
    /** Dropdown empty state */
    emptyState?: ReactNode;
    /** Dropdown loading state */
    loadingState?: ReactNode;
    /** Dropdown search placeholder */
    searchPlaceholder?: string;
    /** Dropdown no results text */
    noResultsText?: string;
    /** Dropdown clear text */
    clearText?: string;
    /** Dropdown select all text */
    selectAllText?: string;
    /** Dropdown show select all */
    showSelectAll?: boolean;
    /** Dropdown close on select */
    closeOnSelect?: boolean;
    /** Dropdown close on outside click */
    closeOnOutsideClick?: boolean;
}
