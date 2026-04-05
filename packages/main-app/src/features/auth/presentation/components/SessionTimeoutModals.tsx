/**
 * SessionTimeoutModals Component - Revolutionary Atomic Architecture
 * 
 * Complete SessionTimeoutModals component with atomic architecture patterns.
 * Provides backward compatibility while using new unified implementation.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

// Import unified component for complete functionality
import SessionTimeoutModals from './SessionTimeoutModals.unified';

// Import legacy types for backward compatibility
import type {
    ISessionTimeoutModalsProps as LegacySessionTimeoutModalsProps,
    SessionTimeoutModalType as LegacySessionTimeoutModalType,
    ISessionTimeoutState as LegacyISessionTimeoutState,
    ISessionTimeoutConfig as LegacyISessionTimeoutConfig,
    ISessionTimeoutService as LegacyISessionTimeoutService
} from './interfaces/ISessionTimeoutModals';

// Re-export unified component as default
export default SessionTimeoutModals;

// Re-export all types for backward compatibility
export type {
    LegacySessionTimeoutModalsProps as ISessionTimeoutModalsProps,
    LegacySessionTimeoutModalType as SessionTimeoutModalType,
    LegacyISessionTimeoutState as ISessionTimeoutState,
    LegacyISessionTimeoutConfig as ISessionTimeoutConfig,
    LegacyISessionTimeoutService as ISessionTimeoutService
};
