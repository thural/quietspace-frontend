import React from 'react';
import { BaseClassComponent } from "../../base/BaseClassComponent";
import { CloseButtonStyled } from "@shared/ui/components/utility";
import { FormStyled } from "@shared/ui/components/utility";
import { ModalStyled } from "@shared/ui/components/feedback";
import Typography from "@/shared/ui/components/utility/Typography";
import { UserAvatarPhoto } from "@shared/ui/components/user";
import { IEditPostFormProps, IEditPostFormState } from './interfaces/EditPostForm';
import { createEditPostFormContainerStyles } from './EditPostForm.styles';

/**
 * EditPostForm Service - Handles edit post form data management and operations
 */
class EditPostFormService {
    /**
     * Initialize post data
     */
    initializePostData(post: any): IEditPostFormState['postData'] {
        return {
            title: post?.title || '',
            content: post?.content || post?.text || '',
            id: post?.id || ''
        };
    }

    /**
     * Handle field changes
     */
    handleFieldChange(postData: IEditPostFormState['postData'], field: string, value: string): IEditPostFormState['postData'] {
        return {
            ...postData,
            [field]: value
        };
    }

    /**
     * Validate post data
     */
    validatePost(postData: IEditPostFormState['postData']): boolean {
        return postData.content.trim().length > 0 && postData.id.length > 0;
    }

    /**
     * Handle form submission
     */
    async handleSubmit(postData: IEditPostFormState['postData'], onSubmit?: (e: React.FormEvent) => void): Promise<void> {
        if (!this.validatePost(postData)) {
            throw new Error('Post validation failed');
        }

        if (onSubmit) {
            // Use provided submit handler
            const syntheticEvent = new Event('submit') as any;
            onSubmit(syntheticEvent);
        } else {
            // Default submission logic
            console.log('Updating post:', postData);

            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1000));
        }
    }

    /**
     * Handle form errors
     */
    handleError(error: Error): void {
        console.error('EditPostForm error:', error);
    }
}

/**
 * EditPostForm Component - Class-based implementation
 * 
 * This component provides a form for users to edit an existing post.
 * It includes fields for the post title and text, as well as controls for
 * submitting the changes. It handles loading and error states during the editing process.
 * 
 * Converted to class-based component following enterprise patterns with proper state management
 * and lifecycle handling.
 * 
 * Extends BaseClassComponent for consistent architecture and error handling.
 * 
 * @param {IEditPostFormProps} props - The component props.
 * @returns {JSX.Element} - The rendered EditPostForm component.
 */
class EditPostForm extends BaseClassComponent<IEditPostFormProps, IEditPostFormState> {
    private editPostFormService: EditPostFormService;

    constructor(props: IEditPostFormProps) {
        super(props);

        this.editPostFormService = new EditPostFormService();

        this.state = {
            postData: this.editPostFormService.initializePostData(props.post),
            isLoading: false,
            hasError: false,
            error: null,
            isMounted: false
        };
    }

    override componentDidMount(): void {
        this.setState({ isMounted: true });
    }

    override componentDidUpdate(prevProps: IEditPostFormProps): void {
        if (prevProps.post !== this.props.post) {
            this.setState({
                postData: this.editPostFormService.initializePostData(this.props.post)
            });
        }
    }

    override componentWillUnmount(): void {
        this.setState({ isMounted: false });
    }

    /**
     * Handle field changes
     */
    private handleFieldChange = (field: string, value: string): void => {
        this.setState(prevState => ({
            postData: this.editPostFormService.handleFieldChange(prevState.postData, field, value)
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

        try {
            this.setState({ isLoading: true, hasError: false, error: null });

            await this.editPostFormService.handleSubmit(this.state.postData, this.props.onSubmit);

            this.setState({ isLoading: false });

            // Close form if cancel handler is provided
            if (this.props.onCancel) {
                this.props.onCancel();
            }

        } catch (error) {
            this.editPostFormService.handleError(error as Error);
            this.setState({
                isLoading: false,
                hasError: true,
                error: error as Error
            });
        }
    };

    /**
     * Handle modal click to prevent propagation
     */
    private handleModalClick = (e: React.MouseEvent): void => {
        e.stopPropagation();
    };

    /**
     * Render loading state
     */
    private renderLoading = (): React.ReactNode => (
        <div className="loading-spinner">Loading...</div>
    );

    /**
     * Render error state
     */
    protected override renderError = (): React.ReactNode => (
        <div className="error-message">Could not load post</div>
    );

    /**
     * Main render method
     */
    override render(): React.ReactNode {
        const {
            user,
            formData = {},
            isSubmitting = false,
            isDisabled = false,
            minHeight = "3rem",
            placeholder = "What's on your mind?",
            showTitle = true,
            testId,
            theme
        } = this.props;
        const { postData, isLoading, hasError } = this.state;

        const styles = createEditPostFormContainerStyles(theme);

        if (isLoading) return this.renderLoading();
        if (hasError) return this.renderError();

        return (
            <div className={`${styles} edit-post-form`} data-testid={testId}>
                <ModalStyled onClick={this.handleModalClick}>
                    <CloseButtonStyled handleToggle={this.props.onCancel} />
                    <Typography className="typography-center" type="h4">Edit Post</Typography>
                    <UserAvatarPhoto userId={String(user?.id || '')} />
                    <FormStyled>
                        {showTitle && (
                            <div className="title-input">
                                <input
                                    type="text"
                                    placeholder="Post title (optional)"
                                    value={formData.title || postData.title || ''}
                                    onChange={(e) => this.handleFieldChange('title', e.target.value)}
                                    disabled={isDisabled}
                                />
                            </div>
                        )}
                        <div className="content-input">
                            <textarea
                                value={formData.content || postData.content}
                                onChange={(e) => this.handleFieldChange('content', e.target.value)}
                                placeholder={placeholder}
                                disabled={isDisabled}
                                rows={5}
                            />
                        </div>
                        <div className="form-controls">
                            <button
                                className="cancel-button"
                                onClick={this.props.onCancel}
                                disabled={isSubmitting}
                            >
                                Cancel
                            </button>
                            <button
                                className="submit-button"
                                onClick={this.handleSubmit}
                                disabled={isDisabled || !this.editPostFormService.validatePost(postData) || isSubmitting}
                            >
                                {isSubmitting ? 'Updating...' : 'Update Post'}
                            </button>
                        </div>
                    </FormStyled>
                </ModalStyled>
            </div>
        );
    }
}

export default EditPostForm;
