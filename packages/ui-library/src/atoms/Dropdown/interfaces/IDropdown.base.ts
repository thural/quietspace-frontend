/**
 * Base Dropdown Component Interface
 * 
 * Revolutionary atomic interface with generalized patterns
 * for maximum code reuse and SOLID compliance.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type { ReactNode } from 'react';
import type { ComponentSize } from '../../../utils/types';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type {
    IPureComponentProps
} from '../../../shared/base/BaseClassComponent.types';
import type {
    IDisplayConfig
} from '../../../shared/interfaces/component-patterns';

/**
 * Dropdown variant types
 */
export type DropdownVariant = 'default' | 'outlined' | 'filled' | 'minimal';

/**
 * Dropdown size types
 */
export type DropdownSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

/**
 * Dropdown position types
 */
export type DropdownPosition = 'bottom-left' | 'bottom-right' | 'top-left' | 'top-right' | 'center';

/**
 * Dropdown trigger types
 */
export type DropdownTrigger = 'click' | 'hover' | 'focus' | 'context-menu';

/**
 * Base Dropdown Component Props - Single Responsibility: Display Only
 * Uses generalized interfaces for maximum code reuse
 * 
 * PERFECT: Extends generalized interfaces with component-specific properties
 * - IPureComponentProps: id, className, testId, children, theme, onClick, style, aria-label, role
 * - IDisplayConfig: value, label, description, placeholder, showLabel, showDescription, formatValue
 * - Component-specific: dropdownVariant, dropdownSize, dropdownPosition, dropdownTrigger, disabled, readonly, placeholder, options, dropdownValue, multiple, searchable, clearable
 */
export interface IBaseDropdownProps extends
    IPureComponentProps,        // id, className, testId, children, theme, onClick, style, aria-label, role
    IDisplayConfig {            // value, label, description, placeholder, showLabel, showDescription, formatValue
    /** Dropdown variant for visual styling */
    dropdownVariant?: DropdownVariant;

    /** Dropdown size */
    dropdownSize?: DropdownSize;

    /** Dropdown position relative to trigger */
    dropdownPosition?: DropdownPosition;

    /** Dropdown trigger mechanism */
    dropdownTrigger?: DropdownTrigger;

    /** Whether dropdown is disabled */
    disabled?: boolean;

    /** Whether dropdown is readonly */
    readonly?: boolean;

    /** Placeholder text */
    placeholder?: string;

    /** Dropdown options */
    options?: Array<{
        value: string | number;
        label: string;
        disabled?: boolean;
        description?: string;
        icon?: ReactNode;
        group?: string;
    }>;

    /** Selected value(s) - renamed to avoid conflict with IDisplayConfig */
    dropdownValue?: string | number | Array<string | number>;

    /** Whether multiple selection is allowed */
    multiple?: boolean;

    /** Whether dropdown is searchable */
    searchable?: boolean;

    /** Whether selection can be cleared */
    clearable?: boolean;

    /** Maximum visible items */
    maxVisibleItems?: number;

    /** Whether to show virtual scrolling */
    virtualScroll?: boolean;

    /** Container size */
    containerSize?: ComponentSize;

    /** Override theme for proper typing */
    theme: ThemeTokens;
}
