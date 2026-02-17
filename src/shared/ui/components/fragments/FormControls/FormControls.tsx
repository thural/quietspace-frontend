import React from 'react';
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

/**
 * FormControls component.
 * 
 * This component provides a flexible area for form controls, including a submit button
 * and any additional children components. It implements the IFormControls interface for
 * consistent behavior across the application. The submit button can be disabled and shows
 * a loading state when the form is submitting.
 * 
 * Converted to shared UI component following enterprise patterns.
 * 
 * @param {IFormControlsProps} props - The component props.
 * @returns {JSX.Element} - The rendered FormControls component.
 */
const FormControls: React.FC<IFormControlsProps> = ({
    isLoading = false,
    isDisabled = false,
    handleSubmit,
    submitText = "Submit",
    loadingText = "Submitting...",
    variant = 'primary',
    layout = 'horizontal',
    showCancelButton = false,
    handleCancel,
    cancelText = "Cancel",
    children,
    className,
    testId
}) => {
    /**
     * Handles submit button click
     */
    const handleSubmitClick = () => {
        if (handleSubmit && !isDisabled && !isLoading) {
            handleSubmit();
        }
    };

    /**
     * Handles cancel button click
     */
    const handleCancelClick = () => {
        if (handleCancel && !isLoading) {
            handleCancel();
        }
    };

    /**
     * Gets button variant styles
     */
    const getButtonVariantClass = (buttonVariant: string) => {
        return `button-${buttonVariant}`;
    };

    /**
     * Renders loading spinner
     */
    const renderLoadingSpinner = () => (
        <div className="loading-spinner">
            <div className="spinner"></div>
        </div>
    );

    return (
        <div 
            className={`form-controls ${layout} ${className || ''}`}
            data-testid={testId}
        >
            {children && (
                <div className="controls-children">
                    {children}
                </div>
            )}

            <div className="controls-buttons">
                {showCancelButton && (
                    <button
                        className={`control-button cancel ${getButtonVariantClass('secondary')}`}
                        onClick={handleCancelClick}
                        disabled={isLoading}
                        type="button"
                    >
                        {cancelText}
                    </button>
                )}

                <button
                    className={`control-button submit ${getButtonVariantClass(variant)}`}
                    onClick={handleSubmitClick}
                    disabled={isDisabled || isLoading}
                    type="submit"
                >
                    {isLoading ? (
                        <div className="button-content">
                            {renderLoadingSpinner()}
                            <span>{loadingText}</span>
                        </div>
                    ) : (
                        <span>{submitText}</span>
                    )}
                </button>
            </div>
        </div>
    );
};

export default FormControls;
