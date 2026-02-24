import React, { PureComponent, ReactNode } from 'react';
import { IEditPostFormProps, IEditPostFormState } from './interfaces/EditPostForm';
import { EditPostForm } from './EditPostForm';

/**
 * EditPostForm Container Component
 * 
 * Container component that manages all business logic for post editing,
 * including form validation, submission, and error handling.
 * Follows enterprise PureComponent pattern with state management.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */
export class EditPostFormContainer extends PureComponent<IEditPostFormProps, IEditPostFormState> {
    static displayName = 'EditPostFormContainer';

    /**
     * Get initial state for component
     */
    state: IEditPostFormState = {
        postData: {
            title: '',
            content: '',
            id: ''
        },
        isLoading: false,
        hasError: false,
        error: null,
        isMounted: false
    };

    /**
     * Component did mount
     */
    componentDidMount(): void {
        this.setState({ isMounted: true });
        this.initializePostData();
    }

    /**
     * Component did update
     */
    componentDidUpdate(prevProps: IEditPostFormProps): void {
        if (prevProps.post !== this.props.post) {
            this.initializePostData();
        }
    }

    /**
     * Component will unmount
     */
    componentWillUnmount(): void {
        this.setState({ isMounted: false });
    }

    /**
     * Initialize post data from props
     */
    private initializePostData = (): void => {
        const { post } = this.props;

        this.setState({
            postData: {
                title: post?.title || '',
                content: post?.content || post?.text || '',
                id: post?.id || ''
            }
        });
    };

    /**
     * Handle field changes
     */
    private handleFieldChange = (field: string, value: string): void => {
        this.setState(prevState => ({
            postData: {
                ...prevState.postData,
                [field]: value
            }
        }));

        if (this.props.onFieldChange) {
            this.props.onFieldChange(field, value);
        }
    };

    /**
     * Handle form submission
     */
    private handleSubmit = async (e: React.FormEvent): Promise<void> => {
        e.preventDefault();

        const { postData } = this.state;
        const { onSubmit } = this.props;

        if (!this.validatePost()) {
            throw new Error('Post validation failed');
        }

        try {
            this.setState({ isLoading: true, hasError: false, error: null });

            if (onSubmit) {
                // Use provided submit handler
                onSubmit(e);
            } else {
                // Default submission logic
                console.log('Updating post:', postData);

                // Simulate API call
                await new Promise(resolve => setTimeout(resolve, 1000));
            }

            this.setState({ isLoading: false });

            // Close form if cancel handler is provided
            if (this.props.onCancel) {
                this.props.onCancel();
            }

        } catch (error) {
            this.setState({
                isLoading: false,
                hasError: true,
                error: error as Error
            });
            console.error('EditPostForm error:', error);
        }
    };

    /**
     * Handle modal click to prevent propagation
     */
    private handleModalClick = (e: React.MouseEvent): void => {
        e.stopPropagation();
    };

    /**
     * Validate post data
     */
    private validatePost = (): boolean => {
        const { postData } = this.state;
        return postData.content.trim().length > 0 && postData.id.length > 0;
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
            user,
            formData = {},
            isSubmitting = false,
            isDisabled = false,
            minHeight = "3rem",
            placeholder = "What's on your mind?",
            showTitle = true,
            testId,
            theme,
            onCancel
        } = this.props;

        const {
            postData,
            isLoading,
            hasError,
            error
        } = this.state;

        return (
            <EditPostForm
                post={this.props.post}
                postData={postData}
                isLoading={isLoading}
                hasError={hasError}
                error={error}
                isMounted={this.state.isMounted}
                onFieldChange={this.handleFieldChange}
                onSubmit={this.handleSubmit}
                onModalClick={this.handleModalClick}
                onClearError={this.clearError}
                onValidatePost={this.validatePost}
                user={user}
                formData={formData}
                isSubmitting={isSubmitting}
                isDisabled={isDisabled}
                minHeight={minHeight}
                placeholder={placeholder}
                showTitle={showTitle}
                testId={testId}
                theme={theme}
                onCancel={onCancel}
            />
        );
    }
}

export default EditPostFormContainer;
