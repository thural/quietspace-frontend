/**
 * Interactive Input Component Interface
 * 
 * Revolutionary atomic interface with generalized patterns
 * for maximum code reuse and SOLID compliance.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type { ThemeTokens } from '@quiet-space/core-theming';
import type { 
    IEventHandlers
} from '../../../shared/interfaces/component-patterns';
import type { IBaseInputProps } from './IInput.base';

/**
 * Interactive Input Component Props - Single Responsibility: Interactive Display
 * Uses generalized interfaces for maximum code reuse
 * 
 * PERFECT: Extends BaseInputProps with interaction capabilities
 * - IBaseInputProps: All display functionality including onClick
 * - Additional event handlers (excluding conflicting ones): onDoubleClick, onRightClick, onFocus, onBlur, onKeyDown, onKeyUp, onTouchStart, onTouchEnd, onTouchMove, onLongPress, onScroll, onResize
 * - Component-specific: specific input event handlers
 */
export interface IInteractiveInputProps extends 
    IBaseInputProps {
    // Inherits ALL display functionality from IBaseInputProps (including onClick)
    
    // Additional event handlers from IEventHandlers (excluding conflicts)
    /** Double click handler */
    onDoubleClick?: () => void;
    
    /** Right click handler */
    onRightClick?: (event: MouseEvent) => void;
    
    /** Focus handler */
    onFocus?: (event: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
    
    /** Blur handler */
    onBlur?: (event: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
    
    /** Key down handler */
    onKeyDown?: (event: React.KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
    
    /** Key up handler */
    onKeyUp?: (event: React.KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
    
    /** Touch start handler (mobile) */
    onTouchStart?: (event: React.TouchEvent<HTMLInputElement>) => void;
    
    /** Touch end handler (mobile) */
    onTouchEnd?: (event: React.TouchEvent<HTMLInputElement>) => void;
    
    /** Touch move handler (mobile) */
    onTouchMove?: (event: React.TouchEvent<HTMLInputElement>) => void;
    
    /** Long press handler for mobile */
    onLongPress?: () => void;
    
    /** Scroll handler */
    onScroll?: (event: Event) => void;
    
    /** Resize handler */
    onResize?: (event: UIEvent) => void;
    
    // Input-specific event handlers
    /** Change handler */
    onChange?: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
    
    /** Input handler */
    onInput?: (event: React.FormEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
    
    /** Select handler */
    onSelect?: (event: React.SyntheticEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
    
    /** Paste handler */
    onPaste?: (event: React.ClipboardEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
    
    /** Cut handler */
    onCut?: (event: React.ClipboardEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
    
    /** Copy handler */
    onCopy?: (event: React.ClipboardEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
}
