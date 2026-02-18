import React from 'react';
import { BaseClassComponent } from "@/shared/components/base/BaseClassComponent";
import { IPollFormProps, IPollFormState } from './interfaces/PollForm';

/**
 * PollForm Service - Handles poll form validation and operations
 */
class PollFormService {
    /**
     * Validate specific option
     */
    validateOption(optionNumber: number, postData: any): boolean {
        // Require option3 to be filled if option4 is filled
        return optionNumber === 4 && postData.option3 && !postData.option3.trim();
    }

    /**
     * Get validation errors for all options
     */
    getValidationErrors(postData: any, maxOptions: number): Record<number, boolean> {
        const errors: Record<number, boolean> = {};

        for (let i = 1; i <= maxOptions; i++) {
            errors[i] = this.validateOption(i, postData);
        }

        return errors;
    }

    /**
     * Handle option changes
     */
    handleOptionChange(field: string, value: string, handleChange: (field: string, value: string) => void): void {
        handleChange(field, value);
    }

    /**
     * Handle form errors
     */
    handleError(error: Error): void {
        console.error('PollForm error:', error);
    }
}

/**
 * PollForm Component - Class-based implementation
 * 
 * This component renders a form for creating a poll with multiple options.
 * The form allows users to add up to four options and provides a button to remove the poll entirely.
 * The form is conditionally rendered based on poll view state with proper validation.
 * 
 * Converted to class-based component following enterprise patterns with proper state management
 * and lifecycle handling.
 * 
 * Extends BaseClassComponent for consistent architecture and error handling.
 * 
 * @param {IPollFormProps} props - The component props.
 * @returns {JSX.Element} - The rendered PollForm component.
 */
class PollForm extends BaseClassComponent<IPollFormProps, IPollFormState> {
    private pollFormService: PollFormService;

    constructor(props: IPollFormProps) {
        super(props);

        this.pollFormService = new PollFormService();

        this.state = {
            isMounted: false,
            hasError: false,
            error: null,
            validationErrors: {}
        };
    }

    override componentDidMount(): void {
        this.setState({ isMounted: true });
        this.updateValidationErrors();
    }

    override componentDidUpdate(prevProps: IPollFormProps): void {
        if (prevProps.postData !== this.props.postData ||
            prevProps.showValidation !== this.props.showValidation) {
            this.updateValidationErrors();
        }
    }

    override componentWillUnmount(): void {
        this.setState({ isMounted: false });
    }

    /**
     * Update validation errors
     */
    private updateValidationErrors = (): void => {
        const { postData, maxOptions = 4 } = this.props;
        const validationErrors = this.pollFormService.getValidationErrors(postData, maxOptions);

        this.setState({ validationErrors });
    };

    /**
     * Handle option changes
     */
    private handleOptionChange = (field: string, value: string): void => {
        this.pollFormService.handleOptionChange(field, value, this.props.handleChange);
    };

    /**
     * Get validation error for specific option
     */
    private getOptionError = (optionNumber: number): boolean => {
        const { showValidation = true } = this.props;
        if (!showValidation) return false;

        return this.state.validationErrors[optionNumber] || false;
    };

    /**
     * Render poll option input
     */
    private renderPollOption = (optionNumber: number, placeholder: string): React.ReactNode => {
        const fieldName = `option${optionNumber}`;
        const value = this.props.postData?.[fieldName] ?? "";
        const hasError = this.getOptionError(optionNumber);

        return (
            <div key={fieldName} className={`poll-option-input ${hasError ? 'has-error' : ''}`}>
                <input
                    type="text"
                    name={fieldName}
                    placeholder={placeholder}
                    value={value}
                    onChange={(e) => this.handleOptionChange(fieldName, e.target.value)}
                    className="poll-input"
                />
                {hasError && (
                    <span className="error-message">This field is required when option 4 is filled</span>
                )}
            </div>
        );
    };

    /**
     * Render error state
     */
    protected override renderError = (): React.ReactNode => {
        if (!this.state.hasError) return null;

        return (
            <div className="poll-form-error">
                <p>Error: {this.state.error?.message}</p>
            </div>
        );
    };

    /**
     * Main render method
     */
    override render(): React.ReactNode {
        const { pollView, maxOptions = 4, testId } = this.props;

        if (!pollView?.enabled) {
            return null;
        }

        return (
            <div className="poll-form" data-testid={testId}>
                {this.renderError()}

                <div className="poll-form-body">
                    {this.renderPollOption(1, "yes")}
                    {this.renderPollOption(2, "no")}
                    {this.renderPollOption(3, "add another option")}
                    {maxOptions >= 4 && this.renderPollOption(4, "add another option")}
                </div>

                <div className="poll-form-actions">
                    <button className="remove-poll" onClick={this.props.togglePoll}>
                        remove poll
                    </button>
                </div>
            </div>
        );
    }
}

export default PollForm;
