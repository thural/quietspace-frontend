import React from 'react';
import { BaseClassComponent } from "@/shared/components/base/BaseClassComponent";
import { IFormControlsProps, IFormControlsState } from './interfaces/FormControls';

/**
 * FormControls Service - Handles form controls data management and operations
 */
class FormControlsService {
    /**
     * Handle submit button click
     */
    handleSubmitClick(isLoading: boolean, isDisabled: boolean, handleSubmit?: () => void): void {
        if (handleSubmit && !isDisabled && !isLoading) {
            handleSubmit();
        }
    }

    /**
     * Handle cancel button click
     */
    handleCancelClick(isLoading: boolean, handleCancel?: () => void): void {
        if (handleCancel && !isLoading) {
            handleCancel();
        }
    }

    /**
     * Get button variant styles
     */
    getButtonVariantClass(buttonVariant: string): string {
        return `button-${buttonVariant}`;
    }

    /**
     * Validate form state
     */
    validateFormState(isLoading: boolean, isDisabled: boolean): boolean {
        return !isLoading && !isDisabled;
    }

    /**
     * Handle form errors
     */
    handleError(error: Error): void {
        console.error('FormControls error:', error);
    }
}

/**
 * FormControls Component - Class-based implementation
 * 
 * This component provides a flexible area for form controls, including a submit button
 * and any additional children components. It implements the IFormControls interface for
 * consistent behavior across the application. The submit button can be disabled and shows
 * a loading state when the form is submitting.
 * 
 * Converted to class-based component following enterprise patterns with proper state management
 * and lifecycle handling.
 * 
 * Extends BaseClassComponent for consistent architecture and error handling.
 * 
 * @param {IFormControlsProps} props - The component props.
 * @returns {JSX.Element} - The rendered FormControls component.
 */
class FormControls extends BaseClassComponent<IFormControlsProps, IFormControlsState> {
    private formControlsService: FormControlsService;

    constructor(props: IFormControlsProps) {
        super(props);

        this.formControlsService = new FormControlsService();

        this.state = {
            isMounted: false,
            hasError: false,
            error: null
        };
    }

    override componentDidMount(): void {
        this.setState({ isMounted: true });
    }

    override componentWillUnmount(): void {
        this.setState({ isMounted: false });
    }

    /**
     * Handle submit button click
     */
    private handleSubmitClick = (): void => {
        const { isLoading = false, isDisabled = false, handleSubmit } = this.props;
        this.formControlsService.handleSubmitClick(isLoading, isDisabled, handleSubmit);
    };

    /**
     * Handle cancel button click
     */
    private handleCancelClick = (): void => {
        const { isLoading = false, handleCancel } = this.props;
        this.formControlsService.handleCancelClick(isLoading, handleCancel);
    };

    /**
     * Render loading spinner
     */
    private renderLoadingSpinner = (): React.ReactNode => (
        <div className="loading-spinner">
            <div className="spinner"></div>
        </div>
    );

    /**
     * Render error state
     */
    protected override renderError = (): React.ReactNode => {
        if (!this.state.hasError) return null;

        return (
            <div className="form-controls-error">
                <p>Error: {this.state.error?.message}</p>
            </div>
        );
    };

    /**
     * Main render method
     */
    override render(): React.ReactNode {
        const {
            isLoading = false,
            isDisabled = false,
            submitText = "Submit",
            loadingText = "Submitting...",
            variant = 'primary',
            layout = 'horizontal',
            showCancelButton = false,
            cancelText = "Cancel",
            children,
            className,
            testId
        } = this.props;

        return (
            <div
                className={`form-controls ${layout} ${className || ''}`}
                data-testid={testId}
            >
                {this.renderError()}

                {children && (
                    <div className="controls-children">
                        {children}
                    </div>
                )}

                <div className="controls-buttons">
                    {showCancelButton && (
                        <button
                            className={`control-button cancel ${this.formControlsService.getButtonVariantClass('secondary')}`}
                            onClick={this.handleCancelClick}
                            disabled={isLoading}
                            type="button"
                        >
                            {cancelText}
                        </button>
                    )}

                    <button
                        className={`control-button submit ${this.formControlsService.getButtonVariantClass(variant)}`}
                        onClick={this.handleSubmitClick}
                        disabled={isDisabled || isLoading}
                        type="submit"
                    >
                        {isLoading ? (
                            <div className="button-content">
                                {this.renderLoadingSpinner()}
                                <span>{loadingText}</span>
                            </div>
                        ) : (
                            <span>{submitText}</span>
                        )}
                    </button>
                </div>
            </div>
        );
    }
}

export default FormControls;
