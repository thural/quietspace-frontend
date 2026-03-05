/**
 * Forms Components Index - Simplified Working Version
 * 
 * Exports only working, verified components from UI Library.
 * Removed broken imports to enable successful builds.
 */

// Pure Form Components - WORKING
import { PureLoginForm } from './PureLoginForm';
import { PureSignupForm } from './PureSignupForm';
import { PureCommentForm } from './PureCommentForm';

// New Reusable Components
import { NotificationSkeleton } from './skeletons/NotificationSkeleton';
import { ChatSkeleton } from './skeletons/ChatSkeleton';
import { ListSkeleton } from './skeletons/ListSkeleton';
import { AsyncState } from './AsyncState';
import { StatItem, StatGroup } from './stat';

export {
    PureLoginForm,
    PureSignupForm,
    PureCommentForm,
    NotificationSkeleton,
    ChatSkeleton,
    ListSkeleton,
    AsyncState,
    StatItem,
    StatGroup
};

// Export types for new stat components
export type {
    IStatItemProps,
    StatItemVariant
} from './stat/StatItem/interfaces';

export type {
    StatGroupLayout,
    IStatConfig,
    IStatGroupProps
} from './stat/StatGroup/interfaces';
export type {
    IPureLoginFormProps,
    IPureLoginFormState,
    IFormData as ILoginFormData,
    IValidationErrors as ILoginValidationErrors
} from './PureLoginForm/interfaces';

export type {
    IPureSignupFormProps,
    IPureSignupFormState,
    IFormData as ISignupFormData,
    IValidationErrors as ISignupValidationErrors
} from './PureSignupForm/interfaces';

export type {
    IPureCommentFormProps,
    IPureCommentFormState,
    IFormData as ICommentFormData,
    IValidationErrors as ICommentValidationErrors
} from './PureCommentForm/interfaces';

// Export types for new reusable components
export type {
    INotificationSkeletonProps,
    NotificationSkeletonVariant
} from './skeletons/NotificationSkeleton/interfaces';

export type {
    IChatSkeletonProps,
    ChatSkeletonVariant
} from './skeletons/ChatSkeleton/interfaces';

export type {
    IListSkeletonProps,
    ListSkeletonVariant
} from './skeletons/ListSkeleton/interfaces';

export type {
    AsyncStateType,
    IAsyncStateProps,
    IAsyncStateLoading,
    IAsyncStateError,
    IAsyncStateEmpty,
    IAsyncStateSuccess
} from './AsyncState/interfaces';

// Export styles for pure form components
export {
    createLoginFormStyles,
    title as createLoginFormTitleStyles,
    formField as createLoginFormFieldStyles,
    buttonContainer as createLoginButtonContainerStyles,
    primaryButton as createLoginPrimaryButtonStyles,
    secondaryButton as createLoginSecondaryButtonStyles,
    secondaryText as createLoginSecondaryTextStyles,
    errorMessage as createLoginErrorMessageStyles,
    validationError as createLoginValidationErrorStyles
} from './PureLoginForm/styles';

export {
    createSignupFormStyles,
    title as createSignupFormTitleStyles,
    formField as createSignupFormFieldStyles,
    buttonContainer as createSignupButtonContainerStyles,
    primaryButton as createSignupPrimaryButtonStyles,
    secondaryButton as createSignupSecondaryButtonStyles,
    secondaryText as createSignupSecondaryTextStyles,
    errorMessage as createSignupErrorMessageStyles,
    validationError as createSignupValidationErrorStyles
} from './PureSignupForm/styles';

export {
    createCommentFormStyles,
    title as createCommentFormTitleStyles,
    formField as createCommentFormFieldStyles,
    buttonContainer as createCommentButtonContainerStyles,
    primaryButton as createCommentPrimaryButtonStyles,
    secondaryButton as createCommentSecondaryButtonStyles,
    errorMessage as createCommentErrorMessageStyles,
    validationError as createCommentValidationErrorStyles
} from './PureCommentForm/styles';

// Legacy Authentication Components - WORKING
export { default as LoginForm } from './LoginForm';
export { default as SignupForm } from './SignupForm';

// Export types for authentication components
export type {
    ISignupFormProps,
    ISignupFormState,
    ISignupFormFormData,
    ISignupFormValidationErrors
} from './SignupForm/interfaces';

// Export styles for legacy components
export {
    createLoginFormContainerStyles,
    createLoginFormTitleStyles as createLegacyLoginFormTitleStyles,
    createFormContentStyles as createLoginFormContentStyles,
    createFormInputStyles as createLoginFormInputStyles,
    createSubmitButtonStyles as createLoginSubmitButtonStyles,
    createSecondaryTextStyles as createLoginSecondaryTextStylesLegacy,
    createSecondaryButtonStyles as createLoginSecondaryButtonStylesLegacy,
    createErrorStyles as createLoginErrorStyles,
    createLoadingStyles as createLoginLoadingStyles,
    createValidationErrorStyles as createLoginValidationErrorStylesLegacy
} from './LoginForm/styles';

export {
    createSignupFormContainerStyles,
    createSignupFormTitleStyles as createLegacySignupFormTitleStyles,
    createFormContentStyles as createSignupFormContentStyles,
    createFormInputStyles as createSignupFormInputStyles,
    createSubmitButtonStyles as createSignupSubmitButtonStyles,
    createSecondaryTextStyles as createSignupSecondaryTextStylesLegacy,
    createSecondaryButtonStyles as createSignupSecondaryButtonStylesLegacy,
    createErrorStyles as createSignupErrorStyles,
    createLoadingStyles as createSignupLoadingStyles,
    createValidationErrorStyles as createSignupValidationErrorStylesLegacy
} from './SignupForm/styles';

// Working FormControls Components
export { default as FormControls } from './FormControls/FormControls';
export { default as FormControlsContainer } from './FormControls/FormControlsContainer';
export type { IFormControlsProps } from './FormControls/FormControls';
export type { IFormControlsContainerProps, IFormControlsContainerState } from './FormControls/FormControlsContainer';

// Working FormField Component
export { FormField } from './FormField';
export type { IFormFieldProps, IFormFieldState, IFormFieldValidationRule as IFormFieldValidationRuleType } from './FormField';

// Working Checkbox Component
export { CheckboxComponent } from './CheckboxComponent';

// Working TwoFactorAuth Component
export { default as TwoFactorAuth } from './TwoFactorAuth';
export type { ITwoFactorAuthProps, ITwoFactorAuthState } from './TwoFactorAuth/interfaces';
