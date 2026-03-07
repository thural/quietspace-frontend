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
    IEventHandlers
} from '../../../shared/interfaces/component-patterns';
import type { IBaseCheckBoxProps } from './ICheckBox.base';

/**
 * Interactive CheckBox Component Props - Single Responsibility: Interactive CheckBox Display
 * Uses generalized interfaces for maximum code reuse
 * 
 * PERFECT: Extends BaseCheckBoxProps with interaction capabilities
 * - IBaseCheckBoxProps: All display functionality including state and checkbox properties
 * - IClickInteractionConfig: clickAnimation, preventDefault, stopPropagation, debounceMs, throttleMs
 * - Additional event handlers (excluding conflicts): onDoubleClick, onRightClick, onFocus, onBlur, onKeyDown, onKeyUp, onTouchStart, onTouchEnd, onTouchMove, onLongPress, onScroll, onResize
 * - Component-specific: onChange, onCheck, onUncheck, onToggle
 */
export interface IInteractiveCheckBoxProps extends
    IBaseCheckBoxProps,
    IClickInteractionConfig {
    // Inherits ALL click interaction functionality from generalized interfaces
    // Inherits ALL display functionality from IBaseCheckBoxProps (including onClick)

    // Additional event handlers from IEventHandlers (excluding conflicts)
    /** Double click handler */
    onDoubleClick?: () => void;

    /** Right click handler */
    onRightClick?: (event: MouseEvent) => void;

    /** Focus handler */
    onFocus?: (event: React.FocusEvent<HTMLInputElement>) => void;

    /** Blur handler */
    onBlur?: (event: React.FocusEvent<HTMLInputElement>) => void;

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

    // Component-specific event handlers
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
}
