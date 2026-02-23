import { ISharedComponentProps } from "@/shared/ui/interfaces/ISharedComponents";
import { IBaseComponentState } from "../../base/BaseClassComponent";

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
 */

import { IBaseComponentProps, IBaseComponentState } from "@/shared/ui/interfaces/ISharedComponents";
import { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Signup form component props interface
 */
export interface ISignupFormProps extends Omit<IBaseComponentProps, 'theme'> {
    /** Form title */
    title?: string;
    /** Submit button text */
    submitText?: string;
    /** Login link text */
    loginText?: string;
    /** Whether to show login link */
    showLoginLink?: boolean;
    /** Login click handler */
    onLoginClick?: () => void;
    /** Form submit handler */
    onSubmit?: (data: ISignupFormData) => Promise<void>;
    /** Theme object (required) */
    theme: ThemeTokens;
    layout?: 'default' | 'compact' | 'centered';
}

/**
 * Form data interface for signup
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
 * Signup form component state interface
 */
export interface ISignupFormState extends IBaseComponentState {
    mounted: boolean;
    formData: ISignupFormData;
    isLoading: boolean;
    isError: boolean;
    isValid: boolean;
    fieldErrors: Record<string, string>;
}
