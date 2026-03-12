/**
 * @internal
 * Internal use only - not part of public API
 */

/**
 * @internal
 * Internal use only - not part of public API
 */

/**
 * Core Authentication - MFA Features Bundle
 *
 * Provides multi-factor authentication functionality including:
 * - TOTP (Time-based One-Time Password)
 * - SMS verification
 * - Backup codes
 * - MFA orchestration
 */

// MFA orchestrator
export {
    UnifiedMFAOrchestrator
} from '../../mfa';

// MFA Factory functions
export {
    createDefaultMFAOrchestrator,
    createCustomMFAOrchestrator,
    createTestMFAOrchestrator,
    createDefaultTOTPService,
    createDefaultSMSService,
    createDefaultBackupCodeService,
    DEFAULT_MFA_CONFIG
} from '../../mfa/factory';

// MFA Types - Export for UI library integration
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
} from '../../mfa/types/mfa.types';

// MFA interfaces
export type {
    ITOTPService,
    TOTPConfig,
    TOTPEnrollmentData,
    TOTPVerificationResult,
    ISMSService,
    SMSConfig,
    SMSEnrollmentData,
    SMSVerificationResult,
    IBackupCodeService,
    BackupCodesConfig,
    BackupCodesEnrollmentData,
    BackupCodeVerificationResult,
    IMFAService
} from '../../mfa';

// MFA services
export {
    UnifiedTOTPService,
    UnifiedSMSService,
    UnifiedBackupCodeService
} from '../../mfa';

// Module information
export const AUTH_MFA_VERSION = '1.0.0';
