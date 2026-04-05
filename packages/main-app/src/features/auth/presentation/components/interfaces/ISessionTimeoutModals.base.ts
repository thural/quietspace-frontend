/**
 * Base SessionTimeoutModals Component Interface
 * 
 * Single responsibility interface for session timeout display functionality.
 * Extends generalized patterns for maximum code reuse across session management components.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type { ReactNode } from 'react';
import type { IBaseComponentProps } from '@/shared/components/base/BaseClassComponent';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Session timeout modal types
 * Defines the different types of session timeout modals
 */
export type SessionTimeoutModalType = 'warning' | 'final_warning' | 'expired';

/**
 * Session timeout state
 * Defines the current state of the session timeout system
 */
export interface ISessionTimeoutState {
    /** Whether session is active */
    isActive: boolean;
    
    /** Whether warning is shown */
    isWarning: boolean;
    
    /** Whether final warning is shown */
    isFinalWarning: boolean;
    
    /** Whether session is expired */
    isExpired: boolean;
    
    /** Time remaining in seconds */
    timeRemaining: number;
    
    /** Whether session can be extended */
    canExtend: boolean;
    
    /** Number of remaining extensions */
    remainingExtensions: number;
    
    /** Session expiration time */
    expiresAt: Date | null;
    
    /** Last activity time */
    lastActivity: Date | null;
}

/**
 * Session timeout configuration
 * Defines configuration for session timeout behavior
 */
export interface ISessionTimeoutConfig {
    /** Session timeout duration in minutes */
    timeoutMinutes: number;
    
    /** Warning duration in minutes before timeout */
    warningMinutes: number;
    
    /** Final warning duration in minutes before timeout */
    finalWarningMinutes: number;
    
    /** Maximum number of session extensions */
    maxExtensions: number;
    
    /** Extension duration in minutes */
    extensionMinutes: number;
    
    /** Whether to show countdown timer */
    showCountdown: boolean;
    
    /** Whether to auto-extend on activity */
    autoExtend: boolean;
    
    /** Activity detection events */
    activityEvents: string[];
}

/**
 * Session timeout service interface
 * Defines the contract for session timeout services
 * following dependency inversion principle
 */
export interface ISessionTimeoutService {
    /**
     * Gets current session timeout state
     * 
     * @returns {Promise<ISessionTimeoutState>} Current session state
     */
    getState(): Promise<ISessionTimeoutState>;

    /**
     * Extends the current session
     * 
     * @param {number} minutes - Extension duration in minutes
     * @returns {Promise<boolean>} Whether extension was successful
     */
    extendSession(minutes?: number): Promise<boolean>;

    /**
     * Starts session timeout monitoring
     * 
     * @param {ISessionTimeoutConfig} config - Timeout configuration
     * @returns {Promise<void>} Promise that resolves when monitoring starts
     */
    startMonitoring(config: ISessionTimeoutConfig): Promise<void>;

    /**
     * Stops session timeout monitoring
     * 
     * @returns {Promise<void>} Promise that resolves when monitoring stops
     */
    stopMonitoring(): Promise<void>;

    /**
     * Updates last activity time
     * 
     * @returns {Promise<void>} Promise that resolves when activity is updated
     */
    updateActivity(): Promise<void>;

    /**
     * Forces session expiration
     * 
     * @returns {Promise<void>} Promise that resolves when session expires
     */
    forceExpire(): Promise<void>;
}

/**
 * Base SessionTimeoutModals component interface
 * Extends main-app base patterns with session timeout-specific display properties
 */
export interface IBaseSessionTimeoutModalsProps extends
    IBaseComponentProps {
    /** Theme tokens for styling - REQUIRED for enterprise consistency */
    theme: ThemeTokens;
    
    /** Session timeout service instance - optional for dependency injection */
    timeoutService?: ISessionTimeoutService;
    
    /** Session timeout configuration */
    config?: ISessionTimeoutConfig;
    
    /** Current session timeout state - optional for external control */
    sessionState?: ISessionTimeoutState;
    
    /** Which modal type to show */
    modalType?: SessionTimeoutModalType;
    
    /** Whether to show warning modal */
    showWarning?: boolean;
    
    /** Whether to show final warning modal */
    showFinalWarning?: boolean;
    
    /** Whether to show expired modal */
    showExpired?: boolean;
    
    /** Whether countdown is enabled */
    showCountdown?: boolean;
    
    /** Whether session can be extended */
    canExtend?: boolean;
    
    /** Number of remaining extensions */
    remainingExtensions?: number;
    
    /** On session extend callback */
    onExtendSession?: (minutes?: number) => Promise<void> | void;
    
    /** On warning dismiss callback */
    onDismissWarning?: () => void;
    
    /** On final warning dismiss callback */
    onDismissFinalWarning?: () => void;
    
    /** On session expired callback */
    onSessionExpired?: () => void;
    
    /** On state change callback */
    onStateChange?: (state: ISessionTimeoutState) => void;
    
    /** Children elements for additional content */
    children?: ReactNode;
}
