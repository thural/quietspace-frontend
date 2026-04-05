/**
 * Interactive SessionTimeoutModals Component Interface
 * 
 * Extends base session timeout modals with comprehensive interaction patterns
 * for maximum reusability across different session management contexts.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type { ReactNode } from 'react';
import type { IBaseSessionTimeoutModalsProps, SessionTimeoutModalType } from './ISessionTimeoutModals.base';

/**
 * Interactive SessionTimeoutModals component interface
 * Extends base session timeout modals with interaction patterns
 */
export interface IInteractiveSessionTimeoutModalsProps extends
    IBaseSessionTimeoutModalsProps {
    /** Current countdown time in seconds */
    countdownSeconds?: number;
    
    /** Whether countdown is running */
    isCountingDown?: boolean;
    
    /** Whether modal is visible */
    isVisible?: boolean;
    
    /** Whether session is being extended */
    isExtending?: boolean;
    
    /** Modal position on screen */
    position?: 'top' | 'center' | 'bottom' | 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left';
    
    /** Modal animation type */
    animation?: 'fade' | 'slide' | 'scale' | 'bounce';
    
    /** Whether modal is dismissible */
    dismissible?: boolean;
    
    /** Whether to show close button */
    showCloseButton?: boolean;
    
    /** Whether to show backdrop */
    showBackdrop?: boolean;
    
    /** Whether backdrop is clickable */
    backdropClickable?: boolean;
    
    /** Whether to play sound on warning */
    playSound?: boolean;
    
    /** Sound frequency for warning */
    soundFrequency?: number;
    
    /** Whether to vibrate on mobile */
    vibrate?: boolean;
    
    /** Vibration pattern */
    vibrationPattern?: number[];
    
    /** Countdown change handler */
    onCountdownChange?: (seconds: number) => void;
    
    /** Modal visibility change handler */
    onVisibilityChange?: (visible: boolean) => void;
    
    /** Modal dismiss handler */
    onDismiss?: (modalType: SessionTimeoutModalType) => void;
    
    /** Modal close handler */
    onClose?: (modalType: SessionTimeoutModalType) => void;
    
    /** Backdrop click handler */
    onBackdropClick?: () => void;
    
    /** Activity detection handler */
    onActivityDetected?: () => void;
    
    /** Extension success handler */
    onExtensionSuccess?: (newExpiryTime: Date) => void;
    
    /** Extension failure handler */
    onExtensionFailure?: (error: Error) => void;
    
    /** Children elements for additional content */
    children?: ReactNode;
}
