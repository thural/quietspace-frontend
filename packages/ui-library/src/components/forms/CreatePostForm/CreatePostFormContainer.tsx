import React, { PureComponent, ReactNode } from 'react';
import { ICreatePostFormProps, ICreatePostFormState } from './interfaces/CreatePostForm';
import CreatePostForm from './CreatePostForm';

/**
 * CreatePostForm Container Component
 * 
 * Container component that manages all business logic for post creation,
 * including form validation, file uploads, poll management, and submission.
 * Follows enterprise PureComponent pattern with state management.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */
export class CreatePostFormContainer extends PureComponent<ICreatePostFormProps, ICreatePostFormState> {
    static displayName = 'CreatePostFormContainer';

    /**
     * Get initial state for component
     */
    state: ICreatePostFormState = {
        formData: {
            title: '',
            text: '',
            viewAccess: 'public',
            pollOptions: ['', '']
        },
        isSubmitting: false,
        hasError: false,
        error: null,
        showPollOptions: false,
        isMounted: false
    };

    /**
     * Component did mount
     */
    componentDidMount(): void {
        this.setState({ isMounted: true });
        this.initializeForm();
    }

    /**
     * Component did update
     */
    componentDidUpdate(prevProps: ICreatePostFormProps): void {
        if (prevProps.title !== this.props.title ||
            prevProps.text !== this.props.text ||
            prevProps.viewAccess !== this.props.viewAccess) {
            this.initializeForm();
        }
    }

    /**
     * Component will unmount
     */
    componentWillUnmount(): void {
        this.setState({ isMounted: false });
    }

    /**
     * Initialize form with props
     */
    private initializeForm = (): void => {
        const { title, text, viewAccess } = this.props;

        this.setState({
            formData: {
                title: title || '',
                text: text || '',
                viewAccess: viewAccess || 'public',
                pollOptions: ['', '']
            }
        });
    };

    /**
     * Handle form data changes
     */
    private handleInputChange = (field: string, value: string): void => {
        this.setState(prevState => ({
            formData: {
                ...prevState.formData,
                [field]: value
            }
        }));
    };

    /**
     * Handle form submission
     */
    private handleSubmit = async (): Promise<void> => {
        const { formData } = this.state;
        const { userId, toggleForm } = this.props;

        if (!this.validateForm()) {
            throw new Error('Form validation failed');
        }

        try {
            this.setState({ isSubmitting: true, hasError: false, error: null });

            // TODO: Implement actual post creation logic
            console.log('Creating post:', { ...formData, userId });
            
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1000));

            this.setState({ isSubmitting: false });
            
            if (toggleForm) {
                toggleForm();
            }

        } catch (error) {
            this.setState({
                isSubmitting: false,
                hasError: true,
                error: error as Error
            });
            console.error('CreatePostForm error:', error);
        }
    };

    /**
     * Handle file upload
     */
    private handleFileChange = async (file: File | null): Promise<void> => {
        if (!file) return;

        try {
            // TODO: Implement proper file upload logic
            const imageUrl = URL.createObjectURL(file);
            this.handleInputChange('imageUrl', imageUrl);
        } catch (error) {
            this.setState({
                hasError: true,
                error: error as Error
            });
            console.error('File upload error:', error);
        }
    };

    /**
     * Handle view access selection
     */
    private handleViewSelect = (option: string): void => {
        this.handleInputChange('viewAccess', option);
    };

    /**
     * Toggle poll view
     */
    private togglePoll = (): void => {
        this.setState(prevState => ({
            showPollOptions: !prevState.showPollOptions
        }));
    };

    /**
     * Handle poll option change
     */
    private handlePollOptionChange = (index: number, value: string): void => {
        this.setState(prevState => {
            const newOptions = [...(prevState.formData.pollOptions || ['', ''])];
            newOptions[index] = value;

            return {
                formData: {
                    ...prevState.formData,
                    pollOptions: newOptions
                }
            };
        });
    };

    /**
     * Add poll option
     */
    private addPollOption = (): void => {
        this.setState(prevState => {
            const newOptions = [...(prevState.formData.pollOptions || [])];
            newOptions.push('');

            return {
                formData: {
                    ...prevState.formData,
                    pollOptions: newOptions
                }
            };
        });
    };

    /**
     * Remove poll option
     */
    private removePollOption = (index: number): void => {
        this.setState(prevState => {
            const newOptions = [...(prevState.formData.pollOptions || [])];
            newOptions.splice(index, 1);

            return {
                formData: {
                    ...prevState.formData,
                    pollOptions: newOptions
                }
            };
        });
    };

    /**
     * Validate form
     */
    private validateForm = (): boolean => {
        const { formData } = this.state;
        return formData.text.trim().length > 0;
    };

    /**
     * Clear error
     */
    private clearError = (): void => {
        this.setState({ hasError: false, error: null });
    };

    /**
     * Main render method
     */
    render(): ReactNode {
        const { 
            disabled = false, 
            loading = false, 
            testId, 
            theme,
            toggleForm,
            userId
        } = this.props;

        const { 
            formData, 
            isSubmitting, 
            hasError, 
            error, 
            showPollOptions 
        } = this.state;

        return (
            <CreatePostForm
                formData={formData}
                isSubmitting={isSubmitting}
                hasError={hasError}
                error={error}
                showPollOptions={showPollOptions}
                onInputChange={this.handleInputChange}
                onSubmit={this.handleSubmit}
                onFileChange={this.handleFileChange}
                onViewSelect={this.handleViewSelect}
                onTogglePoll={this.togglePoll}
                onPollOptionChange={this.handlePollOptionChange}
                onAddPollOption={this.addPollOption}
                onRemovePollOption={this.removePollOption}
                onClearError={this.clearError}
                disabled={disabled}
                loading={loading}
                testId={testId}
                theme={theme}
                toggleForm={toggleForm}
                userId={userId}
            />
        );
    }
}

export default CreatePostFormContainer;
