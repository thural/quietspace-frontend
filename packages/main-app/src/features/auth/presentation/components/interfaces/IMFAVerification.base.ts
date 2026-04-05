/**
 * Base MFAVerification Component Interface
 * 
 * Single responsibility interface for MFA verification display functionality.
 * Extends generalized patterns for maximum code reuse across authentication components.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type { ReactNode } from 'react';
import type { IBaseComponentProps } from '@/shared/components/base/BaseClassComponent';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * MFA verification method types
 * Defines supported multi-factor authentication methods
 */
export type MFAMethod = 'totp' | 'sms' | 'backup_code' | 'biometric' | 'security_key';

/**
 * MFA verification method configuration
 * Defines configuration for each verification method
 */
export interface MFAMethodConfig {
    /** Method type identifier */
    type: MFAMethod;
    
    /** Display name for the method */
    name: string;
    
    /** Method description */
    description: string;
    
    /** Method icon */
    icon?: string;
    
    /** Whether method is available */
    available: boolean;
    
    /** Method priority for ordering */
    priority: number;
    
    /** Additional method-specific configuration */
    config?: Record<string, any>;
}

/**
 * MFA verification request data
 * Defines the structure for verification requests
 */
export interface IMFAVerificationRequest {
    /** User identifier */
    userId: string;
    
    /** Verification method being used */
    method: MFAMethod;
    
    /** Verification code or data */
    code: string;
    
    /** Additional verification context */
    context?: Record<string, any>;
}

/**
 * MFA verification response
 * Defines the structure for verification responses
 */
export interface IMFAVerificationResponse {
    /** Whether verification was successful */
    success: boolean;
    
    /** Verification token or session data */
    token?: string;
    
    /** Additional response data */
    data?: Record<string, any>;
    
    /** Error message if verification failed */
    error?: string;
}

/**
 * MFA verification service interface
 * Defines the contract for MFA verification services
 * following dependency inversion principle
 */
export interface IMFAVerificationService {
    /**
     * Gets available verification methods for user
     * 
     * @param {string} userId - User identifier
     * @returns {Promise<MFAMethodConfig[]>} Available verification methods
     */
    getAvailableMethods(userId: string): Promise<MFAMethodConfig[]>;

    /**
     * Initiates verification for specified method
     * 
     * @param {string} userId - User identifier
     * @param {MFAMethod} method - Verification method
     * @returns {Promise<void>} Promise that resolves when verification is initiated
     */
    initiateVerification(userId: string, method: MFAMethod): Promise<void>;

    /**
     * Verifies MFA code or data
     * 
     * @param {IMFAVerificationRequest} request - Verification request
     * @returns {Promise<IMFAVerificationResponse>} Verification response
     */
    verify(request: IMFAVerificationRequest): Promise<IMFAVerificationResponse>;

    /**
     * Resends verification code
     * 
     * @param {string} userId - User identifier
     * @param {MFAMethod} method - Verification method
     * @returns {Promise<void>} Promise that resolves when code is resent
     */
    resendCode(userId: string, method: MFAMethod): Promise<void>;
}

/**
 * Base MFAVerification component interface
 * Extends main-app base patterns with MFA-specific display properties
 */
export interface IBaseMFAVerificationProps extends
    IBaseComponentProps {
    /** Theme tokens for styling - REQUIRED for enterprise consistency */
    theme: ThemeTokens;
    
    /** User identifier for verification */
    userId: string;
    
    /** MFA verification service instance - optional for dependency injection */
    verificationService?: IMFAVerificationService;
    
    /** Required verification methods */
    requiredMethods?: MFAMethod[];
    
    /** Available verification methods configuration */
    availableMethods?: MFAMethodConfig[];
    
    /** Maximum verification attempts allowed */
    maxAttempts?: number;
    
    /** Resend code timeout in seconds */
    resendTimeout?: number;
    
    /** Show method selection UI */
    showMethodSelection?: boolean;
    
    /** Show backup code option */
    showBackupCode?: boolean;
    
    /** On verification complete callback */
    onVerificationComplete?: (response: IMFAVerificationResponse) => void;
    
    /** On verification error callback */
    onVerificationError?: (error: Error) => void;
    
    /** On method change callback */
    onMethodChange?: (method: MFAMethod | null) => void;
    
    /** On verification attempt callback */
    onVerificationAttempt?: (attempt: number) => void;
    
    /** Children elements for additional content */
    children?: ReactNode;
}
