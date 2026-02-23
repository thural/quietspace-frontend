import { IBaseComponentProps, IBaseComponentState } from "../../../base/BaseClassComponent";
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Props for ActivationForm component
 * 
 * @interface IActivationFormProps
 * @property {string} [title] - Form title
 * @property {string} [submitText] - Submit button text
 * @property {string} [resendText] - Resend code button text
 * @property {number} [codeLength] - Length of activation code (default: 6)
 * @property {number} [countdownPeriod] - Countdown timer period in milliseconds
 * @property {string} [timeUpMessage] - Message when timer expires
 * @property {(formData: IActivationFormData) => Promise<void>} [onSubmit] - Custom submit handler
 * @property {() => Promise<void>} [onResendCode] - Custom resend handler
 * @property {'number' | 'text'} [inputType] - Input type for PIN
 * @property {ThemeTokens} [theme] - Theme tokens object
 */
export interface IActivationFormProps extends IBaseComponentProps {
    title?: string;
    submitText?: string;
    resendText?: string;
    codeLength?: number;
    countdownPeriod?: number;
    timeUpMessage?: string;
    onSubmit?: (formData: IActivationFormData) => Promise<void>;
    onResendCode?: () => Promise<void>;
    inputType?: 'number' | 'text';
    theme: ThemeTokens;
}

/**
 * Form data interface for activation
 * 
 * @interface IActivationFormData
 * @property {string} email - User email
 * @property {string} activationCode - Activation code
 */
export interface IActivationFormData {
    email: string;
    activationCode: string;
}

/**
 * Activation form state interface
 * 
 * @interface IActivationFormState
 * @property {IActivationFormData} formData - Form data
 * @property {boolean} isLoading - Form submission in progress
 * @property {Error | null} error - Error state
 * @property {boolean} isValid - Form validity
 * @property {boolean} canResend - Whether code can be resent
 * @property {number} remainingTime - Remaining countdown time
 * @property {boolean} mounted - Component mount status
 */
export interface IActivationFormState extends IBaseComponentState {
    formData: IActivationFormData;
    isLoading: boolean;
    isValid: boolean;
    canResend: boolean;
    remainingTime: number;
}
