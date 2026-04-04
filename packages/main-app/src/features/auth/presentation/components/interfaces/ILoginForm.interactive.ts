/**
 * Interactive LoginForm Component Interface
 * 
 * Extends base login form with comprehensive interaction patterns
 * for maximum reusability across different authentication contexts.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type { ReactNode } from 'react';
import type { IBaseLoginFormProps, IAuthCredentials } from './ILoginForm.base';

/**
 * Interactive LoginForm component interface
 * Extends base login form with interaction patterns
 */
export interface IInteractiveLoginFormProps extends
    IBaseLoginFormProps {
    /** Login form change handler */
    onChange?: (formData: IAuthCredentials) => void;

    /** Login form submit handler */
    onSubmit?: (formData: IAuthCredentials) => Promise<void> | void;

    /** On successful login callback */
    onLoginSuccess?: (user: any) => void;

    /** On login error callback */
    onLoginError?: (error: Error) => void;

    /** On signup click callback */
    onSignupClick?: () => void;

    /** Children elements for additional content */
    children?: ReactNode;
}
