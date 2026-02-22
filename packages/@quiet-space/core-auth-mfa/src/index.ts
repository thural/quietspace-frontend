/**
 * Core Authentication MFA Module
 *
 * Provides multi-factor authentication services and orchestration.
 * This module can be loaded on-demand when MFA functionality is needed.
 */

// MFA orchestrator and services
export {
    UnifiedMFAOrchestrator
} from '@quiet-space/core-authentication';

// MFA Factory functions
export {
    createDefaultMFAOrchestrator,
    createCustomMFAOrchestrator,
    createTestMFAOrchestrator
} from '@quiet-space/core-authentication';

// MFA Types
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
} from '@quiet-space/core-authentication';

// Module information
export const AUTH_MFA_VERSION = '1.0.0';
export const AUTH_MFA_INFO = {
    name: 'Core Authentication MFA Module',
    version: '1.0.0',
    description: 'Multi-factor authentication services and orchestration',
    features: [
        'MFA orchestration',
        'Multiple MFA methods',
        'Device enrollment',
        'Challenge verification',
        'Recovery options'
    ]
};
