/**
 * Unified MFAVerification Component Interface
 * 
 * Complete MFAVerification interface combining base and interactive patterns
 * for full multi-factor authentication functionality with maximum reusability.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type {
    IBaseMFAVerificationProps,
    IInteractiveMFAVerificationProps,
    MFAMethod,
    MFAMethodConfig,
    IMFAVerificationRequest,
    IMFAVerificationResponse,
    IMFAVerificationService
} from './IMFAVerification.base';

/**
 * Unified MFAVerification component interface
 * Combines base and interactive interfaces for complete functionality
 */
export interface IMFAVerificationProps extends
    IBaseMFAVerificationProps,
    IInteractiveMFAVerificationProps {
    /** Additional state overrides for external control */
    verificationState?: 'initial' | 'method_selection' | 'verification' | 'success' | 'error';
}

// Re-export all types for convenience
export type {
    IBaseMFAVerificationProps,
    IInteractiveMFAVerificationProps,
    MFAMethod,
    MFAMethodConfig,
    IMFAVerificationRequest,
    IMFAVerificationResponse,
    IMFAVerificationService
};
