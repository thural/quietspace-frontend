/**
 * Interactive CheckBox Component Interface
 * 
 * Revolutionary atomic interface with generalized patterns
 * for maximum code reuse and SOLID compliance.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type { ChangeEvent } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type {
    IClickInteractionConfig,
    IEventHandlers,
    IValidationConfig
} from '../../../shared/interfaces/component-patterns';
import type { IBaseCheckBoxProps } from './ICheckBox.base';

/**
 * CheckBox validation result
 */
export interface ICheckBoxValidationResult {
    isValid: boolean;
    hasError?: boolean;
    error?: string;
}

/**
 * CheckBox analytics data
 */
export interface ICheckBoxAnalyticsData {
    timestamp: Date;
    checked: boolean;
    value?: string;
    fieldName?: string;
    action?: string;
}

/**
 * Interactive CheckBox Component Props - Single Responsibility: Interactive CheckBox Display
 * Uses generalized interfaces for maximum code reuse
 * 
 * PERFECT: Extends BaseCheckBoxProps with interaction capabilities
 * - IBaseCheckBoxProps: All display functionality including state and checkbox properties
 * - IClickInteractionConfig: clickAnimation, preventDefault, stopPropagation, debounceMs, throttleMs
 * - IValidationConfig: validation, error handling, validation state
 * - Additional event handlers (excluding conflicts): onDoubleClick, onRightClick, onFocus, onBlur, onKeyDown, onKeyUp, onTouchStart, onTouchEnd, onTouchMove, onLongPress, onScroll, onResize
 * - Component-specific: onChange, onCheck, onUncheck, onToggle, onAnalytics, onFormChange, enableFocusManagement
 */
export interface IInteractiveCheckBoxProps extends
    IBaseCheckBoxProps,
    IClickInteractionConfig,
    IValidationConfig {
    // Inherits ALL click interaction functionality from generalized interfaces
    // Inherits ALL display functionality from IBaseCheckBoxProps (including onClick)
    // Inherits ALL validation functionality from generalized interfaces

    // Additional event handlers from IEventHandlers (excluding conflicts)
    /** Double click handler */
    onDoubleClick?: () => void;

    /** Right click handler */
    onRightClick?: (event: MouseEvent) => void;

    /** Key down handler */
    onKeyDown?: (event: React.KeyboardEvent<HTMLInputElement>) => void;

    /** Key up handler */
    onKeyUp?: (event: React.KeyboardEvent<HTMLInputElement>) => void;

    /** Touch start handler */
    onTouchStart?: (event: React.TouchEvent<HTMLInputElement>) => void;

    /** Touch end handler */
    onTouchEnd?: (event: React.TouchEvent<HTMLInputElement>) => void;

    /** Touch move handler */
    onTouchMove?: (event: React.TouchEvent<HTMLInputElement>) => void;

    /** Long press handler */
    onLongPress?: () => void;

    /** Scroll handler */
    onScroll?: (event: React.UIEvent<HTMLInputElement>) => void;

    /** Resize handler */
    onResize?: (event: React.UIEvent<HTMLInputElement>) => void;

    // Component-specific event handlers (extracted from duplicate files)
    /** Change event handler */
    onChange?: (event: ChangeEvent<HTMLInputElement>) => void;

    /** Check handler */
    onCheck?: (checked: boolean, value?: string) => void;

    /** Uncheck handler */
    onUncheck?: (checked: boolean, value?: string) => void;

    /** Toggle handler */
    onToggle?: (checked: boolean, value?: string) => void;

    /** Indeterminate handler */
    onIndeterminate?: (indeterminate: boolean) => void;

    /** Value change handler */
    onValueChange?: (value?: string) => void;

    /** Focus handler (from Pure CheckBox) */
    onFocus?: () => void;

    /** Blur handler (from Pure CheckBox) */
    onBlur?: () => void;

    // Enterprise features (from CheckBoxContainer)
    /** Analytics handler for tracking user interactions */
    onAnalytics?: (action: string, data: ICheckBoxAnalyticsData) => void;

    /** Validation handler for custom validation logic */
    onValidation?: (checked: boolean) => ICheckBoxValidationResult;

    /** Form integration handler for form state management */
    onFormChange?: (name: string, value: boolean) => void;

    /** Field name for form integration */
    name?: string;

    /** Enable focus management for enterprise focus handling */
    enableFocusManagement?: boolean;
}
