import { ISharedComponentProps } from "@/shared/ui/interfaces/ISharedComponents";
import { IBaseComponentState } from "@/shared/components/base/BaseClassComponent";
import type { MFAMethod as CoreMFAMethod } from '@/core/legacy-auth/authentication/mfa/types/mfa.types";

/**
 * MFA Method types - aligned with core MFA types
 */
export type MFAMethod = CoreMFAMethod['type'];

/**
 * MFA Method interface - compatible with core MFA method
 */
export interface IMFAMethod {
    type: MFAMethod;
    name: string;
    description: string;
    icon: string;
    enabled?: boolean;
    priority?: number;
    setupRequired?: boolean;
}

/**
 * Props for MFAVerification component
 * 
 * @interface IMFAVerificationProps
 * @property {string} userId - User ID for MFA verification
 * @property {(success: boolean) => void} onVerificationComplete - Verification completion handler
 * @property {MFAMethod[]} [requiredMethods] - Required MFA methods
 * @property {boolean} [allowMethodSelection] - Whether to allow method selection
 * @property {number} [maxAttempts] - Maximum verification attempts
 * @property {(error: Error) => void} [onError] - Error handler
 * @property {(method: IMFAMethod) => void} [onMethodSelected] - Method selection handler
 */
export interface IMFAVerificationProps extends ISharedComponentProps {
    userId: string;
    onVerificationComplete: (success: boolean) => void;
    requiredMethods?: MFAMethod[];
    allowMethodSelection?: boolean;
    maxAttempts?: number;
    onError?: (error: Error) => void;
    onMethodSelected?: (method: IMFAMethod) => void;
}

/**
 * MFA verification data interface
 * 
 * @interface IMFAVerificationData
 * @property {string} totpCode - TOTP verification code
 * @property {string} smsCode - SMS verification code
 * @property {string} backupCode - Backup verification code
 * @property {string} emailCode - Email verification code
 * @property {any} biometricData - Biometric verification data
 * @property {any} securityKeyData - Security key verification data
 */
export interface IMFAVerificationData {
    totpCode: string;
    smsCode: string;
    backupCode: string;
    emailCode: string;
    biometricData: any;
    securityKeyData: any;
}

/**
 * MFA verification state interface
 * 
 * @interface IMFAVerificationState
 * @property {IMFAMethod | null} selectedMethod - Currently selected MFA method
 * @property {string} currentStep - Current verification step
 * @property {IMFAVerificationData} verificationData - Verification form data
 * @property {boolean} isLoading - Loading state
 * @property {Error | null} error - Error state
 * @property {number} verificationAttempts - Number of verification attempts
 * @property {boolean} isVerifying - Currently verifying state
 * @property {any} challengeData - Current challenge data
 */
export interface IMFAVerificationState extends IBaseComponentState {
    selectedMethod: IMFAMethod | null;
    currentStep: string;
    verificationData: IMFAVerificationData;
    isLoading: boolean;
    verificationAttempts: number;
    isVerifying: boolean;
    challengeData: any;
}
