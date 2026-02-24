/**
 * Forms Components Index
 * 
 * Exports all form components from shared UI library.
 * Includes Authentication components and existing form components.
 */

// Pure Form Components - NEW ENTERPRISE DECOUPLED COMPONENTS
export { default as PureLoginForm } from './PureLoginForm';
export { default as PureSignupForm } from './PureSignupForm';

// Export types for pure form components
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

// Authentication Components - LEGACY (TO BE REPLACED)
export { default as LoginForm } from './LoginForm';
export { default as SignupForm } from './SignupForm';
export { default as AuthContainer } from './AuthContainer';

// Export types for authentication components
export type {
    ILoginFormProps,
    ILoginFormState,
    ILoginFormFormData,
    ILoginFormValidationErrors
} from './LoginForm/interfaces';

export type {
    ISignupFormProps,
    ISignupFormState,
    ISignupFormFormData,
    ISignupFormValidationErrors
} from './SignupForm/interfaces';

export type {
    IAuthContainerProps,
    IAuthContainerState,
    AuthFormType
} from './AuthContainer/interfaces';

// Export styles for advanced customization
export {
    createLoginFormContainerStyles,
    createLoginFormTitleStyles,
    createFormContentStyles as createLoginFormContentStyles,
    createFormInputStyles as createLoginFormInputStyles,
    createSubmitButtonStyles as createLoginSubmitButtonStyles,
    createSecondaryTextStyles as createLoginSecondaryTextStyles,
    createSecondaryButtonStyles as createLoginSecondaryButtonStyles,
    createErrorStyles as createLoginErrorStyles,
    createLoadingStyles as createLoginLoadingStyles,
    createValidationErrorStyles as createLoginValidationErrorStyles
} from './LoginForm/styles';

export {
    createSignupFormContainerStyles,
    createSignupFormTitleStyles,
    createFormContentStyles as createSignupFormContentStyles,
    createFormInputStyles as createSignupFormInputStyles,
    createSubmitButtonStyles as createSignupSubmitButtonStyles,
    createSecondaryTextStyles as createSignupSecondaryTextStyles,
    createSecondaryButtonStyles as createSignupSecondaryButtonStyles,
    createErrorStyles as createSignupErrorStyles,
    createLoadingStyles as createSignupLoadingStyles,
    createValidationErrorStyles as createSignupValidationErrorStyles
} from './SignupForm/styles';

export {
    createAuthContainerStyles,
    createGreetingSectionStyles,
    createBrandTitleStyles,
    createPrimaryTextStyles,
    createSecondaryTextStyles as createAuthSecondaryTextStyles,
    createFormContainerStyles as createAuthFormContainerStyles,
    createSecurityMonitorStyles,
    createSecurityMonitorTitleStyles
} from './AuthContainer/styles';

// Legacy Form Components
export { Form } from './Form';
export type { IFormConfig, IFormField, IFormValidationRule } from './Form';

export { FormField } from './FormField';
export type { IFormFieldProps, IFormFieldState, IFormFieldValidationRule as IFormFieldValidationRuleType } from './FormField';

export type { IPassInputProps } from './PassInput/interfaces';

export { default as EmojiInput } from './EmojiInput';
export type { IEmojiInputProps } from './EmojiInput/interfaces';

export { default as InputStyled } from './InputStyled';
export type { IInputStyledProps } from './InputStyled/interfaces';

export { default as TextAreaStyled } from './TextAreaStyled';
export type { TextAreaStyledProps } from './TextAreaStyled/interfaces';

export { default as SwitchStyled } from './SwitchStyled';
export type { ISwitchStyledProps } from './SwitchStyled/interfaces';

export { CheckBox } from './CheckBox';
export type { ICheckBoxProps, ICheckBoxState } from './CheckBox/interfaces';

export { CheckboxComponent } from './CheckboxComponent';

export { HiddenFileInput } from './HiddenFileInput';
export type { IHiddenFileInputProps, IHiddenFileInputState } from './HiddenFileInput/interfaces';

export { SearchInput } from './SearchInput';
export type { ISearchInputProps, ISearchInputState, ISearchSuggestion } from './SearchInput/interfaces';

export { StyledButton } from './StyledButton';
export type { IStyledButtonProps, IStyledButtonState } from './StyledButton/interfaces';

export { TextInputStyled } from './TextInputStyled';
export type { ITextInputStyledProps, ITextInputStyledState } from './TextInputStyled/interfaces';

export { DateRangePicker } from './DateRangePicker';
export type { IDateRange, IDateRangePickerProps, IDateRangePickerState } from './DateRangePicker/interfaces';

export { TwoFactorAuth } from './TwoFactorAuth';
export type { ITwoFactorAuthProps, ITwoFactorAuthState } from './TwoFactorAuth/interfaces';

export { FileUploader } from './FileUploader';
export type { IFileUploaderProps, IFileUploaderState } from './FileUploader/interfaces';

export { EnterpriseInput } from './EnterpriseInput';
export type { InputVariant, InputSize, InputState, IEnterpriseInputProps, IEnterpriseInputState } from './EnterpriseInput/interfaces';
