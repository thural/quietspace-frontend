import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Props for LoginForm component
 */
export interface ILoginFormProps {
    className?: string;
    children?: React.ReactNode;
    testId?: string;
    id?: string;
    onClick?: (event: React.MouseEvent) => void;
    style?: React.CSSProperties;
    title?: string;
    submitText?: string;
    signupText?: string;
    onSubmit?: (email: string, password: string) => Promise<void>;
    onSignupClick?: () => void;
    showSignupLink?: boolean;
    layout?: 'default' | 'compact' | 'centered';
    /** Theme tokens injection - REQUIRED for enterprise consistency */
    theme: ThemeTokens;
}

/**
 * Form data interface for login
 */
export interface ILoginFormData {
    email: string;
    password: string;
}

/**
 * Login form state interface
 */
export interface ILoginFormState {
    formData: ILoginFormData;
    isAuthenticating: boolean;
    isError: boolean;
    error: string | null;
    isValid: boolean;
    fieldErrors: Record<string, string>;
    hookData: any;
    hookError: Error | null;
    mounted: boolean;
}
