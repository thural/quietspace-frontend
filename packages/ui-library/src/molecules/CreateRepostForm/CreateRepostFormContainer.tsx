import React, { PureComponent, ReactNode } from 'react';
import { ICreateRepostFormProps, ICreateRepostFormState } from './interfaces/CreateRepostForm';
import CreateRepostForm from './CreateRepostForm';

/**
 * CreateRepostForm Container Component
 * 
 * Container component that manages all business logic for repost creation,
 * including form validation, submission handling, and state management.
 * Follows enterprise PureComponent pattern with state management.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */
export class CreateRepostFormContainer extends PureComponent<ICreateRepostFormProps, ICreateRepostFormState> {
    static displayName = 'CreateRepostFormContainer';

    /**
     * CreateRepostForm Service - Handles repost form data management and operations
     */
    private createRepostFormService = {
        /**
         * Initialize repost data
         */
        initializeRepostData: (originalPost: any, repostText?: string): ICreateRepostFormState['repostData'] => ({
            text: repostText || '',
            originalPostId: originalPost?.id || ''
        }),

        /**
         * Handle text changes
         */
        handleTextChange: (repostData: ICreateRepostFormState['repostData'], text: string): ICreateRepostFormState['repostData'] => ({
            ...repostData,
            text
        }),

        /**
         * Validate repost data
         */
        validateRepost: (repostData: ICreateRepostFormState['repostData']): boolean =>
            repostData.text.trim().length > 0 && repostData.originalPostId.length > 0,

        /**
         * Format original post for display
         */
        formatOriginalPost: (originalPost: any): any => ({
            id: originalPost?.id || '',
            content: originalPost?.content || originalPost?.text || '',
            authorName: originalPost?.author?.name || originalPost?.authorName || 'Unknown',
            createdAt: originalPost?.createdAt || new Date().toISOString()
        }),

        /**
         * Handle form submission
         */
        handleSubmit: async (repostData: ICreateRepostFormState['repostData'], onSubmit?: (e: React.FormEvent) => void): Promise<void> => {
            if (!this.createRepostFormService.validateRepost(repostData)) {
                throw new Error('Repost validation failed');
            }

            if (onSubmit) {
                // Use provided submit handler
                const syntheticEvent = new Event('submit') as any;
                onSubmit(syntheticEvent);
            } else {
                // Default submission logic
                console.log('Creating repost:', repostData);

                // Simulate API call
                await new Promise(resolve => setTimeout(resolve, 1000));
            }
        },

        /**
         * Handle form errors
         */
        handleError: (error: Error): void => {
            console.error('CreateRepostForm error:', error);
        }
    };

    /**
     * Get initial state for component
     */
    state: ICreateRepostFormState = {
        repostData: {
            text: '',
            originalPostId: ''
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
        this.initializeForm();
    }

    /**
     * Component did update
     */
    componentDidUpdate(prevProps: ICreateRepostFormProps): void {
        if (prevProps.originalPost !== this.props.originalPost) {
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
     * Initialize form with original post data
     */
    private initializeForm = (): void => {
        const { originalPost, repostText } = this.props;

        try {
            this.setState({ isLoading: true });

            const repostData = this.createRepostFormService.initializeRepostData(originalPost, repostText);

            this.setState({
                repostData,
                isLoading: false,
                hasError: false,
                error: null
            });
        } catch (error) {
            this.setState({
                hasError: true,
                error: error as Error,
                isLoading: false
            });
        }
    };

    /**
     * Handle text input changes
     */
    private handleTextChange = (text: string): void => {
        const { repostData } = this.state;
        const { onTextChange } = this.props;

        try {
            const updatedRepostData = this.createRepostFormService.handleTextChange(repostData, text);

            this.setState({
                repostData: updatedRepostData,
                hasError: false,
                error: null
            });

            onTextChange?.(text);
        } catch (error) {
            this.setState({
                hasError: true,
                error: error as Error
            });
        }
    };

    /**
     * Handle form submission
     */
    private handleSubmit = async (e: React.FormEvent): Promise<void> => {
        e.preventDefault();

        const { repostData } = this.state;
        const { onSubmit } = this.props;

        try {
            this.setState({ isLoading: true, hasError: false, error: null });

            await this.createRepostFormService.handleSubmit(repostData, onSubmit);

            this.setState({ isLoading: false });
        } catch (error) {
            this.createRepostFormService.handleError(error as Error);
            this.setState({
                hasError: true,
                error: error as Error,
                isLoading: false
            });
        }
    };

    /**
     * Handle form toggle
     */
    private handleToggleForm = (): void => {
        const { onToggleForm } = this.props;
        onToggleForm?.();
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
     * Clear loading state
     */
    private clearLoading = (): void => {
        this.setState({ isLoading: false });
    };

    /**
     * Main render method
     */
    render(): ReactNode {
        const {
            originalPost,
            user,
            isSubmitting = false,
            isDisabled = false,
            minHeight,
            placeholder = 'Share your thoughts...',
            testId
        } = this.props;

        const {
            repostData,
            isLoading,
            hasError,
            error
        } = this.state;

        const formattedOriginalPost = this.createRepostFormService.formatOriginalPost(originalPost);
        const isValid = this.createRepostFormService.validateRepost(repostData);

        return (
            <CreateRepostForm
                originalPost={formattedOriginalPost}
                user={user}
                repostData={repostData}
                isLoading={isLoading}
                hasError={hasError}
                error={error}
                isValid={isValid}
                isSubmitting={isSubmitting || isLoading}
                isDisabled={isDisabled}
                minHeight={minHeight}
                placeholder={placeholder}
                onTextChange={this.handleTextChange}
                onSubmit={this.handleSubmit}
                onToggleForm={this.handleToggleForm}
                onClearError={this.clearError}
                onClearLoading={this.clearLoading}
                testId={testId}
            />
        );
    }
}

export default CreateRepostFormContainer;
