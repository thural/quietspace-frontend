import { IBaseComponentProps } from "../../../base/BaseClassComponent";
import { IBaseComponentState } from "../../../base/BaseClassComponent";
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
