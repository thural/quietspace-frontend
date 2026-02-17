import { ISharedComponentProps } from "@/shared/ui/interfaces/ISharedComponents";
import { IBaseComponentState } from "@/shared/components/base/BaseClassComponent";

/**
 * Props for LoginForm component
 * 
 * @interface ILoginFormProps
 * @property {string} [title] - Form title
 * @property {string} [submitText] - Submit button text
 * @property {string} [signupText] - Signup link text
 * @property {(email: string, password: string) => Promise<void>} [onSubmit] - Custom submit handler
 * @property {() => void} [onSignupClick] - Signup click handler
 * @property {boolean} [showSignupLink] - Whether to show signup link
 * @property {'default' | 'compact' | 'centered'} [layout] - Form layout variant
 */
export interface ILoginFormProps extends ISharedComponentProps {
    title?: string;
    submitText?: string;
    signupText?: string;
    onSubmit?: (email: string, password: string) => Promise<void>;
    onSignupClick?: () => void;
    showSignupLink?: boolean;
    layout?: 'default' | 'compact' | 'centered';
}

/**
 * Form data interface for login
 * 
 * @interface ILoginFormData
 * @property {string} email - User email or username
 * @property {string} password - User password
 */
export interface ILoginFormData {
    email: string;
    password: string;
}

/**
 * Login form state interface
 * 
 * @interface ILoginFormState
 * @property {ILoginFormData} formData - Form data
 * @property {boolean} isAuthenticating - Authentication in progress
 * @property {boolean} isError - Authentication error state
 * @property {Error | null} error - Error object
 * @property {boolean} isValid - Form validity
 * @property {Record<string, string>} fieldErrors - Field-specific errors
 */
export interface ILoginFormState extends IBaseComponentState {
    formData: ILoginFormData;
    isAuthenticating: boolean;
    isError: boolean;
    isValid: boolean;
    fieldErrors: Record<string, string>;
}
