import React, { PureComponent, ReactNode } from 'react';
import { IPollFormProps, IPollFormState } from './interfaces/PollForm';
import PollForm from './PollForm';

/**
 * PollForm Container Component
 * 
 * Container component that manages all business logic for poll creation,
 * including form validation, option management, and state tracking.
 * Follows enterprise PureComponent pattern with state management.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */
export class PollFormContainer extends PureComponent<IPollFormProps, IPollFormState> {
    static displayName = 'PollFormContainer';

    /**
     * PollForm Service - Handles poll form validation and operations
     */
    private pollFormService = {
        /**
         * Validate specific option
         */
        validateOption: (optionNumber: number, postData: any): boolean => {
            // Require option3 to be filled if option4 is filled
            return optionNumber === 4 && postData.option3 && !postData.option3.trim();
        },

        /**
         * Get validation errors for all options
         */
        getValidationErrors: (postData: any, maxOptions: number): Record<number, boolean> => {
            const errors: Record<number, boolean> = {};

            for (let i = 1; i <= maxOptions; i++) {
                errors[i] = this.pollFormService.validateOption(i, postData);
            }

            return errors;
        },

        /**
         * Handle option changes
         */
        handleOptionChange: (field: string, value: string, handleChange: (field: string, value: string) => void): void => {
            handleChange(field, value);
        },

        /**
         * Handle form errors
         */
        handleError: (error: Error): void => {
            console.error('PollForm error:', error);
        }
    };

    /**
     * Get initial state for component
     */
    state: IPollFormState = {
        isMounted: false,
        hasError: false,
        error: null,
        validationErrors: {}
    };

    /**
     * Component did mount
     */
    componentDidMount(): void {
        this.setState({ isMounted: true });
        this.updateValidationErrors();
    }

    /**
     * Component did update
     */
    componentDidUpdate(prevProps: IPollFormProps): void {
        if (prevProps.postData !== this.props.postData ||
            prevProps.showValidation !== this.props.showValidation) {
            this.updateValidationErrors();
        }
    }

    /**
     * Component will unmount
     */
    componentWillUnmount(): void {
        this.setState({ isMounted: false });
    }

    /**
     * Update validation errors
     */
    private updateValidationErrors = (): void => {
        const { postData, maxOptions = 4 } = this.props;

        try {
            const validationErrors = this.pollFormService.getValidationErrors(postData, maxOptions);

            this.setState({
                validationErrors,
                hasError: false,
                error: null
            });
        } catch (error) {
            this.pollFormService.handleError(error as Error);
            this.setState({
                hasError: true,
                error: error as Error
            });
        }
    };

    /**
     * Handle option input changes
     */
    private handleOptionChange = (field: string, value: string): void => {
        const { handleChange } = this.props;

        try {
            this.pollFormService.handleOptionChange(field, value, handleChange);

            // Update validation after change
            setTimeout(() => this.updateValidationErrors(), 0);
        } catch (error) {
            this.pollFormService.handleError(error as Error);
            this.setState({
                hasError: true,
                error: error as Error
            });
        }
    };

    /**
     * Handle poll toggle
     */
    private handleTogglePoll = (): void => {
        const { togglePoll } = this.props;
        togglePoll?.();
    };

    /**
     * Clear error state
     */
    private clearError = (): void => {
        this.setState({
            hasError: false,
            error: null
        });
    };

    /**
     * Main render method
     */
    render(): ReactNode {
        const {
            postData,
            pollView,
            maxOptions = 4,
            showValidation = false,
            testId
        } = this.props;

        const {
            validationErrors,
            hasError,
            error
        } = this.state;

        return (
            <PollForm
                postData={postData}
                pollView={pollView}
                validationErrors={validationErrors}
                hasError={hasError}
                error={error}
                maxOptions={maxOptions}
                showValidation={showValidation}
                onOptionChange={this.handleOptionChange}
                onTogglePoll={this.handleTogglePoll}
                onClearError={this.clearError}
                testId={testId}
            />
        );
    }
}

export default PollFormContainer;
