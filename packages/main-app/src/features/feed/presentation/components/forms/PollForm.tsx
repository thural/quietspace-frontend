import React, { ReactNode } from 'react';
import { IPollForm } from "../../interfaces/componentInterfaces";
import { BaseClassComponent, IBaseComponentProps } from "@/shared/components/base/BaseClassComponent";

/**
 * Props for PollForm component.
 * 
 * @interface PollFormProps
 * @extends IPollForm
 */
interface PollFormProps extends IPollForm, IBaseComponentProps {
    // Additional props can be added here if needed
}

/**
 * State for PollForm component
 */
interface PollFormState {
    // No additional state needed as all data comes from props
}

/**
 * PollForm component.
 * 
 * This component renders a form for creating a poll with multiple options. It implements the
 * IPollForm interface for consistent behavior across the application. The form allows users to add
 * up to four options and provides a button to remove the poll entirely. The form is conditionally
 * rendered based on poll view state with proper validation.
 * 
 * Converted to class-based component following enterprise patterns with proper lifecycle handling.
 * 
 * @author QuietSpace Team
 * @version 1.0.0
 * @since 2023-01-01
 */
class PollForm extends BaseClassComponent<PollFormProps, PollFormState> {

    protected override getInitialState(): Partial<PollFormState> {
        return {};
    }

    private getOptionError = (optionNumber: number): boolean => {
        const { showValidation, postData } = this.props;
        // Only show validation if explicitly enabled
        if (showValidation !== true) return false;
        // Require option3 to be filled if option4 is filled
        const option3 = postData?.option3;
        return optionNumber === 4 && option3 !== undefined && option3.trim().length === 0;
    };

    private handleOptionChange = (field: string, value: string): void => {
        const { handleChange } = this.props;
        handleChange(field, value);
    };

    protected override renderContent(): ReactNode {
        const {
            postData,
            togglePoll,
            pollView,
            className
        } = this.props;

        return (
            <div className={`legacy-poll-form-style ${className || ''}`} style={{ display: pollView.enabled ? 'block' : 'none' }}>
                <div className="legacy-poll-form-body-style">
                    <input
                        className="legacy-poll-option-input-style"
                        name="option1"
                        placeholder="yes"
                        value={postData?.option1 ?? ""}
                        onChange={(e) => this.handleOptionChange('option1', e.target.value)}
                    />
                    <input
                        className="legacy-poll-option-input-style"
                        name="option2"
                        placeholder="no"
                        value={postData?.option2 ?? ""}
                        onChange={(e) => this.handleOptionChange('option2', e.target.value)}
                    />
                    <input
                        className="legacy-poll-option-input-style"
                        name="option3"
                        placeholder="add another option"
                        value={postData?.option3 ?? ""}
                        onChange={(e) => this.handleOptionChange('option3', e.target.value)}
                    />
                    <input
                        className={`legacy-poll-option-input-style ${this.getOptionError(4) ? 'error' : ''}`}
                        name="option4"
                        placeholder="add another option"
                        value={postData?.option4 ?? ""}
                        onChange={(e) => this.handleOptionChange('option4', e.target.value)}
                    />
                </div>
                <button className="close-poll" onClick={togglePoll}>remove poll</button>
            </div>
        );
    }
}

export default PollForm;