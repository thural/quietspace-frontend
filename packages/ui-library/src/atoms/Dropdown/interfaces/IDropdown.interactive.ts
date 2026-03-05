/**
 * Interactive Dropdown Component Interface
 * 
 * Revolutionary atomic interface with generalized patterns
 * for maximum code reuse and SOLID compliance.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type { ThemeTokens } from '@quiet-space/core-theming';
import type { 
    IClickInteractionConfig,
    IEventHandlers
} from '../../../shared/interfaces/component-patterns';
import type { IBaseDropdownProps } from './IDropdown.base';

/**
 * Interactive Dropdown Component Props - Single Responsibility: Interactive Display
 * Uses generalized interfaces for maximum code reuse
 * 
 * PERFECT: Extends BaseDropdownProps with interaction capabilities
 * - IBaseDropdownProps: All display functionality including onClick
 * - IClickInteractionConfig: clickAnimation, preventDefault, stopPropagation, debounceMs, throttleMs
 * - Additional event handlers (excluding conflicts): onDoubleClick, onRightClick, onFocus, onBlur, onKeyDown, onKeyUp, onTouchStart, onTouchEnd, onTouchMove, onLongPress, onScroll, onResize
 * - Component-specific: onOpen, onClose, onSelect, onSearch, onClear, onFilterChange
 */
export interface IInteractiveDropdownProps extends 
    IBaseDropdownProps, 
    IClickInteractionConfig {
    // Inherits ALL click interaction functionality from generalized interfaces
    // Inherits ALL display functionality from IBaseDropdownProps (including onClick)
    
    // Additional event handlers from IEventHandlers (excluding conflicts)
    /** Double click handler */
    onDoubleClick?: () => void;
    
    /** Right click handler */
    onRightClick?: (event: MouseEvent) => void;
    
    /** Focus handler */
    onFocus?: (event: React.FocusEvent<HTMLDivElement>) => void;
    
    /** Blur handler */
    onBlur?: (event: React.FocusEvent<HTMLDivElement>) => void;
    
    /** Key down handler */
    onKeyDown?: (event: React.KeyboardEvent<HTMLDivElement>) => void;
    
    /** Key up handler */
    onKeyUp?: (event: React.KeyboardEvent<HTMLDivElement>) => void;
    
    /** Touch start handler (mobile) */
    onTouchStart?: (event: React.TouchEvent<HTMLDivElement>) => void;
    
    /** Touch end handler (mobile) */
    onTouchEnd?: (event: React.TouchEvent<HTMLDivElement>) => void;
    
    /** Touch move handler (mobile) */
    onTouchMove?: (event: React.TouchEvent<HTMLDivElement>) => void;
    
    /** Long press handler for mobile */
    onLongPress?: () => void;
    
    /** Scroll handler */
    onScroll?: (event: Event) => void;
    
    /** Resize handler */
    onResize?: (event: UIEvent) => void;
    
    // Component-specific extensions
    /** Dropdown open handler */
    onOpen?: () => void;
    
    /** Dropdown close handler */
    onClose?: () => void;
    
    /** Selection change handler */
    onSelect?: (value: string | number | Array<string | number>) => void;
    
    /** Search handler */
    onSearch?: (searchTerm: string) => void;
    
    /** Clear handler */
    onClear?: () => void;
    
    /** Filter change handler */
    onFilterChange?: (filter: string) => void;
}
