/**
 * Interactive Modal Component Interface
 * 
 * Revolutionary atomic interface with complete generalized patterns
 * for maximum code reuse and SOLID compliance.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type { ReactNode } from 'react';
import type {
    IInteractionConfig
} from '../../../shared/interfaces/component-patterns';
import type { IBaseModalProps } from './IModal.base';

/**
 * Interactive Modal Component Props - Single Responsibility: Interactive Display
 * Uses complete generalized interfaces for maximum code reuse
 * 
 * REVOLUTIONARY: Extends BaseModalProps with interaction capabilities
 * - IBaseModalProps: All display functionality including state, accessibility, and icon config
 * - IInteractionConfig: enabled, disabled, isLoading, tooltip, keyboardShortcut
 * - Component-specific: Modal-specific interaction extensions
 */
export interface IInteractiveModalProps extends
    IBaseModalProps,
    IInteractionConfig {
    // Inherits ALL display functionality from IBaseModalProps
    // Inherits ALL interaction functionality from IInteractionConfig

    // Modal-specific interaction extensions
    /** Modal close handler */
    onClose?: () => void;

    /** Modal open handler */
    onOpen?: () => void;

    /** Modal before close handler (can prevent close) */
    onBeforeClose?: () => boolean | Promise<boolean>;

    /** Modal after close handler */
    onAfterClose?: () => void;

    /** Modal before open handler (can prevent open) */
    onBeforeOpen?: () => boolean | Promise<boolean>;

    /** Modal after open handler */
    onAfterOpen?: () => void;

    /** Backdrop click handler */
    onBackdropClick?: (event: React.MouseEvent<HTMLDivElement>) => void;

    /** Escape key handler */
    onEscapeKey?: (event: React.KeyboardEvent<HTMLDivElement>) => void;

    /** Modal focus enter handler */
    onFocusEnter?: (event: React.FocusEvent<HTMLDivElement>) => void;

    /** Modal focus leave handler */
    onFocusLeave?: (event: React.FocusEvent<HTMLDivElement>) => void;

    /** Modal resize handler */
    onResize?: (event: UIEvent) => void;

    /** Modal scroll handler */
    onScroll?: (event: Event) => void;

    /** Modal touch start handler (mobile) */
    onTouchStart?: (event: React.TouchEvent<HTMLDivElement>) => void;

    /** Modal touch end handler (mobile) */
    onTouchEnd?: (event: React.TouchEvent<HTMLDivElement>) => void;

    /** Modal touch move handler (mobile) */
    onTouchMove?: (event: React.TouchEvent<HTMLDivElement>) => void;

    /** Modal swipe handler (mobile) */
    onSwipe?: (direction: 'left' | 'right' | 'up' | 'down') => void;

    /** Modal pinch handler (mobile) */
    onPinch?: (scale: number) => void;

    /** Whether modal is draggable */
    draggable?: boolean;

    /** Modal drag start handler */
    onDragStart?: (event: React.DragEvent<HTMLDivElement>) => void;

    /** Modal drag end handler */
    onDragEnd?: (event: React.DragEvent<HTMLDivElement>) => void;

    /** Modal drop handler */
    onDrop?: (event: React.DragEvent<HTMLDivElement>) => void;

    /** Modal drag over handler */
    onDragOver?: (event: React.DragEvent<HTMLDivElement>) => void;

    /** Whether modal is resizable */
    resizable?: boolean;

    /** Modal resize start handler */
    onResizeStart?: (event: React.MouseEvent<HTMLDivElement>) => void;

    /** Modal resize end handler */
    onResizeEnd?: (event: React.MouseEvent<HTMLDivElement>) => void;

    /** Modal resize move handler */
    onResizeMove?: (event: React.MouseEvent<HTMLDivElement>) => void;

    /** Whether to prevent body scroll when modal is open */
    preventBodyScroll?: boolean;

    /** Whether to restore focus on close */
    restoreFocus?: boolean;

    /** Focus trap configuration */
    focusTrap?: boolean;

    /** Custom focus element selector */
    focusElement?: string;

    /** Whether to show close animation */
    showCloseAnimation?: boolean;

    /** Close animation duration in milliseconds */
    closeAnimationDuration?: number;

    /** Whether to show open animation */
    showOpenAnimation?: boolean;

    /** Open animation duration in milliseconds */
    openAnimationDuration?: number;

    /** Custom interaction feedback */
    interactionFeedback?: ReactNode;

    /** Whether to show interaction feedback */
    showInteractionFeedback?: boolean;
}
