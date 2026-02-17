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
export { default as LoginForm } from './LoginForm';
export type { ILoginFormProps, ILoginFormState, ILoginFormData } from './LoginForm/interfaces/ILoginForm';

export { default as SignupForm } from './SignupForm';
export type { ISignupFormProps, ISignupFormState, ISignupFormData } from './SignupForm/interfaces/ISignupForm';

export { default as ActivationForm } from './ActivationForm';
export type { IActivationFormProps, IActivationFormState, IActivationFormData } from './ActivationForm/interfaces/IActivationForm';

// Container Components
export { default as AuthContainer } from './AuthContainer';
export type { IAuthContainerProps, IAuthContainerState } from './AuthContainer/interfaces/IAuthContainer';

// MFA Components
export { default as MFAEnrollment } from './MFAEnrollment';
export type { IMFAEnrollmentProps, IMFAEnrollmentState, IMFAEnrollmentData, MFAMethod } from './MFAEnrollment/interfaces/IMFAEnrollment';

export { default as MFAVerification } from './MFAVerification';
export type { IMFAVerificationProps, IMFAVerificationState, IMFAVerificationData, MFAMethod as IVerificationMFAMethod, IMFAMethod } from './MFAVerification/interfaces/IMFAVerification';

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
export type { ISharedComponentProps } from "@/shared/ui/interfaces/ISharedComponents";
