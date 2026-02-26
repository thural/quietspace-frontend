/**
 * Forms Components Index
 * 
 * Exports all form components from shared UI library.
 * Includes Authentication components and existing form components.
 */

// Pure Form Components - NEW ENTERPRISE DECOUPLED COMPONENTS
import { PureLoginForm } from './PureLoginForm';
import { PureSignupForm } from './PureSignupForm';
import { PureCommentForm } from './PureCommentForm';

export { PureLoginForm, PureSignupForm, PureCommentForm };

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

export type {
    IPureCommentFormProps,
    IPureCommentFormState,
    IFormData as ICommentFormData,
    IValidationErrors as ICommentValidationErrors
} from './PureCommentForm/interfaces';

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

// New Migrated Components
import { default as TextInput } from './TextInput';
import { default as TitleInput } from './TitleInput';
import { default as ReplyInput } from './ReplyInput';

// Export types for new migrated components
export type { ITextInputProps } from './TextInput';
export type { ITitleInputProps } from './TitleInput';
export type { IReplyInputProps } from './ReplyInput';

// Export new migrated components
export { TextInput, TitleInput, ReplyInput };

// FormControls Components - Container Separation Pattern
export { default as FormControls } from './FormControls/FormControls';
export { default as FormControlsContainer } from './FormControls/FormControlsContainer';
export type { IFormControlsProps } from './FormControls/FormControls';
export type { IFormControlsContainerProps, IFormControlsContainerState } from './FormControls/FormControlsContainer';

// Authentication Components - LEGACY (TO BE REPLACED)
export { default as LoginForm } from './LoginForm';
export { default as SignupForm } from './SignupForm';

// Export types for authentication components
export type {
    ISignupFormProps,
    ISignupFormState,
    ISignupFormFormData,
    ISignupFormValidationErrors
} from './SignupForm/interfaces';

// Export styles for advanced customization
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

// Form Components - Container Separation Pattern
export { Form } from './Form';
export { FormContainer } from './FormContainer';
export type {
    IFormValidationRule,
    IFormField,
    IFormConfig,
    IFormProps
} from './Form';
export type {
    IFormContainerProps,
    IFormContainerState
} from './FormContainer';

export { FormField } from './FormField';
export type { IFormFieldProps, IFormFieldState, IFormFieldValidationRule as IFormFieldValidationRuleType } from './FormField';

export { default as InputStyled } from './InputStyled';
export type { IInputStyledProps } from './InputStyled/interfaces';

export { default as TextAreaStyled } from './TextAreaStyled';
export type { ITextAreaStyledProps } from './TextAreaStyled/interfaces';

export { default as SwitchStyled } from './SwitchStyled';
export type { ISwitchStyledProps } from './SwitchStyled/interfaces';

export { default as CheckBox } from './CheckBox/CheckBox';
export { default as CheckBoxContainer } from './CheckBox/CheckBoxContainer';
export type { ICheckBoxProps, CheckBoxSize } from './CheckBox/CheckBox';
export type { ICheckBoxContainerProps, ICheckBoxContainerState } from './CheckBox/CheckBoxContainer';

export { CheckboxComponent } from './CheckboxComponent';

export { HiddenFileInput } from './HiddenFileInput';
export type { IHiddenFileInputProps, IHiddenFileInputState } from './HiddenFileInput/interfaces';

export { default as SearchInput } from './SearchInput/SearchInput';
export { default as SearchInputContainer } from './SearchInput/SearchInputContainer';
export type { ISearchInputProps, ISearchSuggestion } from './SearchInput/SearchInput';
export type { ISearchInputContainerProps, ISearchInputContainerState } from './SearchInput/SearchInputContainer';

export { StyledButton } from './StyledButton';
export type { IStyledButtonProps, IStyledButtonState } from './StyledButton/interfaces';

export { TextInputStyled } from './TextInputStyled';
export type { ITextInputStyledProps, ITextInputStyledState } from './TextInputStyled/interfaces';

export { default as DateRangePicker } from './DateRangePicker/DateRangePicker';
export { default as DateRangePickerContainer } from './DateRangePicker/DateRangePickerContainer';
export type { IDateRangePickerProps, IDateRange } from './DateRangePicker/DateRangePicker';
export type { IDateRangePickerContainerProps, IDateRangePickerContainerState } from './DateRangePicker/DateRangePickerContainer';

export { default as TwoFactorAuth } from './TwoFactorAuth';
export type { ITwoFactorAuthProps, ITwoFactorAuthState } from './TwoFactorAuth/interfaces';

export { FileUploader } from './FileUploader';
export type { IFileUploaderProps, IFileUploaderState } from './FileUploader/interfaces';

export { EnterpriseInput } from './EnterpriseInput';
export { default as EnterpriseInputContainer } from './EnterpriseInput/EnterpriseInputContainer';
export type { InputVariant, InputSize, InputState, IEnterpriseInputProps } from './EnterpriseInput';
export type { IEnterpriseInputContainerProps, IEnterpriseInputContainerState } from './EnterpriseInput/EnterpriseInputContainer';
