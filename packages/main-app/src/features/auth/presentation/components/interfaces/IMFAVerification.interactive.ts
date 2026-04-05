/**
 * Interactive MFAVerification Component Interface
 * 
 * Extends base MFA verification with comprehensive interaction patterns
 * for maximum reusability across different authentication contexts.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type { ReactNode } from 'react';
import type { IBaseMFAVerificationProps, MFAMethod } from './IMFAVerification.base';

/**
 * Interactive MFAVerification component interface
 * Extends base MFA verification with interaction patterns
 */
export interface IInteractiveMFAVerificationProps extends
    IBaseMFAVerificationProps {
    /** Current verification method */
    currentMethod?: MFAMethod | null;
    
    /** Verification code input value */
    verificationCode?: string;
    
    /** Backup code input value */
    backupCode?: string;
    
    /** Number of verification attempts made */
    verificationAttempts?: number;
    
    /** Whether verification is in progress */
    isVerifying?: boolean;
    
    /** Whether component is loading */
    isLoading?: boolean;
    
    /** Current error message */
    error?: string | null;
    
    /** Whether code can be resent */
    canResend?: boolean;
    
    /** Resend timer countdown */
    resendTimer?: number;
    
    /** Verification code change handler */
    onCodeChange?: (code: string) => void;
    
    /** Backup code change handler */
    onBackupCodeChange?: (code: string) => void;
    
    /** Verification submit handler */
    onVerify?: (code: string, method: MFAMethod) => Promise<void> | void;
    
    /** Method selection handler */
    onMethodSelect?: (method: MFAMethod) => void;
    
    /** Resend code handler */
    onResend?: () => void;
    
    /** Back to method selection handler */
    onBack?: () => void;
    
    /** Cancel verification handler */
    onCancel?: () => void;
    
    /** Children elements for additional content */
    children?: ReactNode;
}
