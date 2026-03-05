/**
 * Interactive Modal Component Interface
 * 
 * Revolutionary atomic interface with generalized patterns
 * for maximum code reuse and SOLID compliance.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type { ThemeTokens } from '@quiet-space/core-theming';
import type { 
    IClickInteractionConfig
} from '../../../shared/interfaces/component-patterns';
import type { IBaseModalProps } from './IModal.base';

/**
 * Interactive Modal Component Props - Single Responsibility: Interactive Display
 * Uses generalized interfaces for maximum code reuse
 * 
 * PERFECT: Extends BaseModalProps with interaction capabilities
 * - IBaseModalProps: All display functionality including onClick
 * - IClickInteractionConfig: clickAnimation, preventDefault, stopPropagation, debounceMs, throttleMs
 * - Component-specific: onClose, onOpen, onBackdropClick
 */
export interface IInteractiveModalProps extends 
    IBaseModalProps, 
    IClickInteractionConfig {
    // Inherits ALL click interaction functionality from generalized interfaces
    // Inherits ALL display functionality from IBaseModalProps (including onClick)
    
    // Component-specific extensions
    /** Modal close handler */
    onClose?: () => void;
    
    /** Modal open handler */
    onOpen?: () => void;
    
    /** Backdrop click handler */
    onBackdropClick?: (event: React.MouseEvent<HTMLDivElement>) => void;
    
    /** Escape key handler */
    onEscapeKey?: (event: React.KeyboardEvent<HTMLDivElement>) => void;
}
