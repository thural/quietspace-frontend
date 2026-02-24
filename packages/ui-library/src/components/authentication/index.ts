/**
 * Authentication Components Export
 * 
 * Clean barrel export for all authentication components following
 * decoupled architecture patterns.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

// Form Components
export { default as LoginForm } from '../forms/LoginForm';
export type { ILoginFormProps, ILoginFormState, ILoginFormFormData, ILoginFormValidationErrors } from '../forms/LoginForm/interfaces/ILoginForm';

export { default as SignupForm } from '../forms/SignupForm';
export type { ISignupFormProps, ISignupFormState, ISignupFormFormData, ISignupFormValidationErrors } from '../forms/SignupForm/interfaces/ISignupForm';

export { default as ActivationForm } from './ActivationForm';
export type { IActivationFormProps, IActivationFormState, IActivationFormData } from './ActivationForm/interfaces/IActivationForm';

// Container Components
export { AuthLayout } from '../../templates/AuthLayout';
export type { IAuthLayoutProps, IAuthLayoutState } from '../../templates/AuthLayout/interfaces/IAuthLayout';

// MFA Components
export { default as MFAEnrollment } from './MFAEnrollment';
export type { IMFAEnrollmentProps, IMFAEnrollmentState, IMFAEnrollmentData, MFAMethod } from './MFAEnrollment/interfaces/IMFAEnrollment';

export { default as MFAVerification } from './MFAVerification';
export type { IMFAVerificationProps, IMFAVerificationState, IMFAVerificationData, IMFAMethod as IVerificationMFAMethod } from './MFAVerification/interfaces/IMFAVerification';

// Guard Components
export { default as AuthGuard } from './guards/AuthGuard';
export type { IAuthGuardProps, IAuthGuardState } from './guards/interfaces/IAuthGuard';

export { default as ProtectedRoute } from './guards/ProtectedRoute';
export type { IProtectedRouteProps, IProtectedRouteState } from './guards/interfaces/IProtectedRoute';

export { default as EnterpriseRoutesPattern } from './guards/EnterpriseRoutesPattern';
export type { IEnterpriseRoutesPatternProps, IEnterpriseRoutesPatternState, IRouteConfig } from './guards/interfaces/IEnterpriseRoutesPattern';

export { default as withAuth } from './guards/withAuth';
export type { IWithAuthProps, IWithAuthState } from './guards/interfaces/IWithAuth';

// Re-export common interfaces
export type { ISharedComponentProps } from "../../interfaces/ISharedComponents";
