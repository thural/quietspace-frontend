import { IBaseComponentProps, IBaseComponentState } from "@/components/base/BaseClassComponent";
import type { ThemeTokens } from '@quiet-space/core-theming/src/tokens';

/**
 * MFA Method types
 */
export type MFAMethod = 'totp' | 'sms' | 'backup_codes' | 'biometric' | 'security_key';

/**
 * Props for MFAEnrollment component
 * 
 * @interface IMFAEnrollmentProps
 * @property {string} userId - User ID for MFA enrollment
 * @property {ThemeTokens} theme - Theme tokens for styling
 * @property {MFAMethod[]} [availableMethods] - Available MFA methods
 * @property {boolean} [showBackupCodes] - Whether to show backup codes option
 * @property {boolean} [requireVerification] - Whether verification is required
 * @property {'selection' | 'setup' | 'verification' | 'complete'} [currentStep] - Current enrollment step
 * @property {IMFAEnrollmentData} [enrollmentData] - Current enrollment data
 * @property {boolean} [isLoading] - Loading state
 * @property {string | null} [error] - Error message
 * @property {(method: MFAMethod) => void} [onMethodSelect] - Method selection handler
 * @property {(field: keyof IMFAEnrollmentData, value: any) => void} [onEnrollmentDataChange] - Enrollment data change handler
 * @property {(data: IMFAEnrollmentData) => Promise<void>} [onEnrollmentSubmit] - Enrollment submission handler
 * @property {(data: any) => Promise<void>} [onVerificationSubmit] - Verification submission handler
 * @property {(data: any) => Promise<void>} [onEnrollmentComplete] - Enrollment completion handler
 * @property {(error: Error) => void} [onError] - Error handler
 */
export interface IMFAEnrollmentProps extends IBaseComponentProps {
    userId: string;
    theme: ThemeTokens;
    availableMethods?: MFAMethod[];
    showBackupCodes?: boolean;
    requireVerification?: boolean;
    currentStep?: 'selection' | 'setup' | 'verification' | 'complete';
    enrollmentData?: IMFAEnrollmentData;
    isLoading?: boolean;
    error?: string | null;
    onMethodSelect?: (method: MFAMethod) => void;
    onEnrollmentDataChange?: (field: keyof IMFAEnrollmentData, value: any) => void;
    onEnrollmentSubmit?: (data: IMFAEnrollmentData) => Promise<void>;
    onVerificationSubmit?: (data: any) => Promise<void>;
    onEnrollmentComplete?: (data: any) => Promise<void>;
    onError?: (error: Error) => void;
}

/**
 * MFA enrollment data interface
 * 
 * @interface IMFAEnrollmentData
 * @property {string} totpCode - TOTP verification code
 * @property {string} smsCode - SMS verification code
 * @property {string} phoneNumber - Phone number for SMS
 * @property {string} countryCode - Country code for phone number
 * @property {string[]} backupCodes - Generated backup codes
 * @property {any} biometricData - Biometric enrollment data
 * @property {any} securityKeyData - Security key enrollment data
 */
export interface IMFAEnrollmentData {
    totpCode: string;
    smsCode: string;
    phoneNumber: string;
    countryCode: string;
    backupCodes: string[];
    biometricData: any;
    securityKeyData: any;
}

/**
 * MFA enrollment state interface
 * 
 * @interface IMFAEnrollmentState
 * @property {MFAMethod} selectedMethod - Currently selected MFA method
 * @property {string} currentStep - Current enrollment step
 * @property {IMFAEnrollmentData} enrollmentData - Enrollment form data
 * @property {boolean} isLoading - Loading state
 * @property {Error | null} error - Error state
 * @property {boolean} showBackupCodes - Backup codes visibility
 * @property {any} mfaData - MFA configuration data
 * @property {any} enrollmentProgress - Enrollment progress tracking
 */
export interface IMFAEnrollmentState extends IBaseComponentState {
    selectedMethod: MFAMethod;
    currentStep: string;
    enrollmentData: IMFAEnrollmentData;
    isLoading: boolean;
    showBackupCodes: boolean;
    mfaData: any;
    enrollmentProgress: any;
}
