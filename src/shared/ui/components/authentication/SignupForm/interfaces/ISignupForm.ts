import { ISharedComponentProps } from "@/shared/ui/interfaces/ISharedComponents";
import { IBaseComponentState } from "@/shared/components/base/BaseClassComponent";

/**
 * Props for SignupForm component
 * 
 * @interface ISignupFormProps
 * @property {string} [title] - Form title
 * @property {string} [submitText] - Submit button text
 * @property {string} [loginText] - Login link text
 * @property {(formData: ISignupFormData) => Promise<void>} [onSubmit] - Custom submit handler
 * @property {() => void} [onLoginClick] - Login click handler
 * @property {boolean} [showLoginLink] - Whether to show login link
 * @property {'default' | 'compact' | 'centered'} [layout] - Form layout variant
 */
export interface ISignupFormProps extends ISharedComponentProps {
    title?: string;
    submitText?: string;
    loginText?: string;
    onSubmit?: (formData: ISignupFormData) => Promise<void>;
    onLoginClick?: () => void;
    showLoginLink?: boolean;
    layout?: 'default' | 'compact' | 'centered';
}

/**
 * Form data interface for signup
 * 
 * @interface ISignupFormData
 * @property {string} username - User username
 * @property {string} firstname - User first name
 * @property {string} lastname - User last name
 * @property {string} email - User email
 * @property {string} password - User password
 * @property {string} confirmPassword - Password confirmation
 */
export interface ISignupFormData {
    username: string;
    firstname: string;
    lastname: string;
    email: string;
    password: string;
    confirmPassword: string;
}

/**
 * Signup form state interface
 * 
 * @interface ISignupFormState
 * @property {ISignupFormData} formData - Form data
 * @property {boolean} isLoading - Form submission in progress
 * @property {boolean} isError - Form error state
 * @property {Error | null} error - Error object
 * @property {boolean} isValid - Form validity
 * @property {Record<string, string>} fieldErrors - Field-specific errors
 */
export interface ISignupFormState extends IBaseComponentState {
    formData: ISignupFormData;
    isLoading: boolean;
    isError: boolean;
    isValid: boolean;
    fieldErrors: Record<string, string>;
}
