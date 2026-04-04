/**
 * Base LoginForm Component Interface
 * 
 * Single responsibility interface for login form display functionality.
 * Extends generalized patterns for maximum code reuse across forms.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type { ReactNode } from 'react';
import type { IBaseComponentProps } from '@/shared/components/base/BaseClassComponent';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Authentication credentials interface
 * Defines the structure for user authentication data
 */
export interface IAuthCredentials {
    /** User email address for authentication */
    email: string;
    /** User password for authentication */
    password: string;
}

/**
 * Authentication service interface
 * Defines the contract for authentication services
 * following dependency inversion principle.
 */
export interface IAuthService {
    /**
     * Authenticates user with provided credentials
     * 
     * @param {IAuthCredentials} credentials - User authentication data
     * @returns {Promise<void>} Promise that resolves on successful authentication
     * @throws {Error} When authentication fails
     */
    authenticate(credentials: IAuthCredentials): Promise<void>;

    /**
     * Checks if user is currently authenticated
     * 
     * @returns {boolean} True if user is authenticated, false otherwise
     */
    isAuthenticated(): boolean;

    /**
     * Gets current authenticated user data
     * 
     * @returns {any} Current user object or null if not authenticated
     */
    getCurrentUser(): any;
}

/**
 * Form validation errors interface
 * Defines the structure for field validation errors
 */
export interface ILoginFormValidationErrors {
    /** Email validation error message */
    email?: string;
    /** Password validation error message */
    password?: string;
}

/**
 * Form data interface
 * Defines the structure of form data managed by login form
 */
export interface ILoginFormFormData {
    /** User email or username */
    email: string;
    /** User password */
    password: string;
}

/**
 * Base LoginForm component interface
 * Extends main-app base patterns with login-specific display properties
 */
export interface IBaseLoginFormProps extends
    IBaseComponentProps {
    /** Theme tokens for styling - REQUIRED for enterprise consistency */
    theme: ThemeTokens;
    /** Authentication service instance - optional for dependency injection */
    authService?: IAuthService;

    /** Show signup link in form */
    showSignupLink?: boolean;

    /** Initial form data for pre-filling */
    initialData?: Partial<IAuthCredentials>;

    /** Form submission handler */
    onSubmit?: (formData: IAuthCredentials) => Promise<void> | void;

    /** Input change handler */
    onChange?: (formData: IAuthCredentials) => void;

    /** On successful login callback */
    onLoginSuccess?: (user: any) => void;

    /** On login error callback */
    onLoginError?: (error: Error) => void;

    /** On signup click callback */
    onSignupClick?: () => void;

    /** Children elements for additional content */
    children?: ReactNode;
}
