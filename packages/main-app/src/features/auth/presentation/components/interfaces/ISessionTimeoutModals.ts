/**
 * Unified SessionTimeoutModals Component Interface
 * 
 * Complete SessionTimeoutModals interface combining base and interactive patterns
 * for full session management functionality with maximum reusability.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type {
    IBaseSessionTimeoutModalsProps,
    SessionTimeoutModalType,
    ISessionTimeoutState,
    ISessionTimeoutConfig,
    ISessionTimeoutService
} from './ISessionTimeoutModals.base';
import type {
    IInteractiveSessionTimeoutModalsProps
} from './ISessionTimeoutModals.interactive';

/**
 * Unified SessionTimeoutModals component interface
 * Combines base and interactive interfaces for complete functionality
 */
export interface ISessionTimeoutModalsProps extends
    IBaseSessionTimeoutModalsProps,
    IInteractiveSessionTimeoutModalsProps {
    /** Additional state overrides for external control */
    isModalOpen?: boolean;
    modalTitle?: string;
    modalMessage?: string;
    modalIcon?: string;
}

// Re-export all types for convenience
export type {
    IBaseSessionTimeoutModalsProps,
    IInteractiveSessionTimeoutModalsProps,
    SessionTimeoutModalType,
    ISessionTimeoutState,
    ISessionTimeoutConfig,
    ISessionTimeoutService
};
