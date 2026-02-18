import { ISharedComponentProps } from "@/shared/ui/interfaces/ISharedComponents";

/**
 * Props for FormControls component.
 * 
 * @interface IFormControlsProps
 * @property {boolean} [isLoading] - Whether the form is currently submitting.
 * @property {boolean} [isDisabled] - Whether the submit button is disabled.
 * @property {() => void} [handleSubmit] - Function to handle form submission.
 * @property {string} [submitText] - Text for the submit button.
 * @property {string} [loadingText] - Text for the loading state.
 * @property {'default' | 'primary' | 'secondary' | 'danger'} [variant] - Button variant.
 * @property {'horizontal' | 'vertical'} [layout] - Layout direction for controls.
 * @property {boolean} [showCancelButton] - Whether to show a cancel button.
 * @property {() => void} [handleCancel] - Function to handle cancel action.
 * @property {string} [cancelText] - Text for the cancel button.
 */
export interface IFormControlsProps extends ISharedComponentProps {
    isLoading?: boolean;
    isDisabled?: boolean;
    handleSubmit?: () => void;
    submitText?: string;
    loadingText?: string;
    variant?: 'default' | 'primary' | 'secondary' | 'danger';
    layout?: 'horizontal' | 'vertical';
    showCancelButton?: boolean;
    handleCancel?: () => void;
    cancelText?: string;
}
