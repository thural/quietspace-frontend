/**
 * MFAVerification Component - Revolutionary Atomic Architecture
 * 
 * Complete MFAVerification component with atomic architecture patterns.
 * Provides backward compatibility while using new unified implementation.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

// Import unified component for complete functionality
import MFAVerification from './MFAVerification.unified';

// Import legacy types for backward compatibility
import type {
    IMFAVerificationProps as LegacyMFAVerificationProps,
    MFAMethod as LegacyMFAMethod,
    MFAMethodConfig as LegacyMFAMethodConfig,
    IMFAVerificationService as LegacyIMFAVerificationService
} from './interfaces/IMFAVerification';

// Re-export unified component as default
export default MFAVerification;

// Re-export all types for backward compatibility
export type {
    LegacyMFAVerificationProps as IMFAVerificationProps,
    LegacyMFAMethod as MFAMethod,
    LegacyMFAMethodConfig as MFAMethodConfig,
    LegacyIMFAVerificationService as IMFAVerificationService
};
