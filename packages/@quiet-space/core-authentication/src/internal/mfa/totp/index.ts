/**
 * @internal
 * Internal use only - not part of public API
 */

/**
Skipping duplicate @internal
 * Internal use only - not part of public API
 */

/**
 * Core Authentication - TOTP MFA Bundle
 *
 * Provides TOTP (Time-based One-Time Password) functionality:
 * - TOTP generation and validation
 * - TOTP enrollment management
 * - TOTP QR code generation
 * - TOTP backup codes
 */

// TOTP service implementation
export {
    UnifiedTOTPService
} from '../services/UnifiedTOTPService';

// MFA types
export type {
    MFAMethod,
    MFAEnrollment,
    MFAVerification,
    MFAChallenge,
    MFAEnrollmentStatus,
    MFAVerificationStatus,
    MFAChallengeStatus,
    DeviceInfo,
    EnrollmentMetadata,
    MFAConfig
} from '../types/mfa.types';

// TOTP service (fallback)
export {
    TOTPService
} from '../services/TOTPService';

// Module information
export const AUTH_TOTP_VERSION = '1.0.0';
