/**
 * Base SignupForm Component Interface
 * 
 * Single responsibility interface for signup form display functionality.
 * Extends generalized patterns for maximum code reuse across forms.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type { ReactNode } from 'react';
import type { IBaseComponentProps } from '@/shared/components/base/BaseClassComponent';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Registration data interface
 * Defines the structure for user registration data
 */
export interface IRegistrationData {
    /** User username for registration */
    username: string;
    
    /** User first name for registration */
    firstname: string;
    
    /** User last name for registration */
    lastname: string;
    
    /** User email address for registration */
    email: string;
    
    /** User password for registration */
    password: string;
    
    /** User password confirmation for registration */
    confirmPassword: string;
}

/**
 * Authentication service interface
 * Defines the contract for authentication services
 * following dependency inversion principle
 */
export interface IAuthService {
    /**
     * Registers user with provided data
     * 
     * @param {IRegistrationData} data - User registration data
     * @returns {Promise<void>} Promise that resolves on successful registration
     * @throws {Error} When registration fails
     */
    register(data: IRegistrationData): Promise<void>;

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
export interface ISignupFormValidationErrors {
    /** Username validation error message */
    username?: string;
    
    /** First name validation error message */
    firstname?: string;
    
    /** Last name validation error message */
    lastname?: string;
    
    /** Email validation error message */
    email?: string;
    
    /** Password validation error message */
    password?: string;
    
    /** Confirm password validation error message */
    confirmPassword?: string;
}

/**
 * Form data interface
 * Defines the structure of form data managed by signup form
 */
export interface ISignupFormFormData {
    /** User username */
    username: string;
    
    /** User first name */
    firstname: string;
    
    /** User last name */
    lastname: string;
    
    /** User email */
    email: string;
    
    /** User password */
    password: string;
    
    /** User password confirmation */
    confirmPassword: string;
}

/**
 * Base SignupForm component interface
 * Extends main-app base patterns with signup-specific display properties
 */
export interface IBaseSignupFormProps extends
    IBaseComponentProps {
    /** Theme tokens for styling - REQUIRED for enterprise consistency */
    theme: ThemeTokens;
    
    /** Authentication service instance - optional for dependency injection */
    authService?: IAuthService;
    
    /** Show login link in form */
    showLoginLink?: boolean;
    
    /** Initial form data for pre-filling */
    initialData?: Partial<IRegistrationData>;
    
    /** Form submission handler */
    onSubmit?: (formData: IRegistrationData) => Promise<void> | void;
    
    /** Input change handler */
    onChange?: (formData: IRegistrationData) => void;
    
    /** On successful registration callback */
    onSignupSuccess?: (user: any) => void;
    
    /** On registration error callback */
    onSignupError?: (error: Error) => void;
    
    /** On login click callback */
    onLoginClick?: () => void;
    
    /** Children elements for additional content */
    children?: ReactNode;
}
