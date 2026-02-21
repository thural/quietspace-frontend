import React from 'react';
import { BaseClassComponent } from "../../base/BaseClassComponent";
import { FormStyled } from "@shared/ui/components/utility";
import { ModalStyled } from "@shared/ui/components/feedback";
import { UserAvatarPhoto } from "@shared/ui/components/user";
import { PostCard } from "@shared/ui/components/social";
import { ICreateRepostFormProps, ICreateRepostFormState } from './interfaces/CreateRepostForm';
import { createRepostTextareaStyles } from './CreateRepostForm.styles';

/**
 * CreateRepostForm Service - Handles repost form data management and operations
 */
class CreateRepostFormService {
    /**
     * Initialize repost data
     */
    initializeRepostData(originalPost: any, repostText?: string): ICreateRepostFormState['repostData'] {
        return {
            text: repostText || '',
            originalPostId: originalPost?.id || ''
        };
    }

    /**
     * Handle text changes
     */
    handleTextChange(repostData: ICreateRepostFormState['repostData'], text: string): ICreateRepostFormState['repostData'] {
        return {
            ...repostData,
            text
        };
    }

    /**
     * Validate repost data
     */
    validateRepost(repostData: ICreateRepostFormState['repostData']): boolean {
        return repostData.text.trim().length > 0 && repostData.originalPostId.length > 0;
    }

    /**
     * Format original post for display
     */
    formatOriginalPost(originalPost: any): any {
        return {
            id: originalPost?.id || '',
            content: originalPost?.content || originalPost?.text || '',
            authorName: originalPost?.author?.name || originalPost?.authorName || 'Unknown',
            createdAt: originalPost?.createdAt || new Date().toISOString()
        };
    }

    /**
     * Handle form submission
     */
    async handleSubmit(repostData: ICreateRepostFormState['repostData'], onSubmit?: (e: React.FormEvent) => void): Promise<void> {
        if (!this.validateRepost(repostData)) {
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
    }

    /**
     * Handle form errors
     */
    handleError(error: Error): void {
        console.error('CreateRepostForm error:', error);
    }
}

/**
 * CreateRepostForm Component - Class-based implementation
 * 
 * This component provides a form for users to create a repost of an existing post.
 * It includes a textarea for user comments, displays the original post,
 * and manages form submission with proper loading and disabled states.
 * 
 * Converted to class-based component following enterprise patterns with proper state management
 * and lifecycle handling.
 * 
 * Extends BaseClassComponent for consistent architecture and error handling.
 * 
 * @param {ICreateRepostFormProps} props - The component props.
 * @returns {JSX.Element} - The rendered CreateRepostForm component.
 */
class CreateRepostForm extends BaseClassComponent<ICreateRepostFormProps, ICreateRepostFormState> {
    private createRepostFormService: CreateRepostFormService;

    constructor(props: ICreateRepostFormProps) {
        super(props);

        this.createRepostFormService = new CreateRepostFormService();

        this.state = {
            repostData: this.createRepostFormService.initializeRepostData(props.originalPost, props.repostText),
            isLoading: false,
            hasError: false,
            error: null,
            isMounted: false
        };
    }

    override componentDidMount(): void {
        this.setState({ isMounted: true });
    }

    override componentDidUpdate(prevProps: ICreateRepostFormProps): void {
        if (prevProps.originalPost !== this.props.originalPost ||
            prevProps.repostText !== this.props.repostText) {
            this.setState({
                repostData: this.createRepostFormService.initializeRepostData(this.props.originalPost, this.props.repostText)
            });
        }
    }

    override componentWillUnmount(): void {
        this.setState({ isMounted: false });
    }

    /**
     * Handle text changes
     */
    private handleTextChange = (text: string): void => {
        this.setState(prevState => ({
            repostData: this.createRepostFormService.handleTextChange(prevState.repostData, text)
        }));

        if (this.props.onTextChange) {
            this.props.onTextChange(text);
        }
    };

    /**
     * Handle form submission
     */
    private handleSubmit = async (e: React.FormEvent): Promise<void> => {
        e.preventDefault();

        try {
            this.setState({ isLoading: true, hasError: false, error: null });

            await this.createRepostFormService.handleSubmit(this.state.repostData, this.props.onSubmit);

            this.setState({ isLoading: false });

            // Close form if toggle handler is provided
            if (this.props.onToggleForm) {
                this.props.onToggleForm();
            }

        } catch (error) {
            this.createRepostFormService.handleError(error as Error);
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
     * Render error state
     */
    override renderError(): React.ReactNode {
        if (!this.state.hasError) return null;

        return (
            <div className="repost-form-error">
                <p>Error: {this.state.error?.message}</p>
            </div>
        );
    };

    /**
     * Main render method
     */
    override renderContent(): React.ReactNode {
        const {
            user,
            isSubmitting = false,
            isDisabled = false,
            minHeight = "3rem",
            placeholder = "Add a comment to your repost...",
            testId
        } = this.props;
        const { repostData, isLoading } = this.state;

        // Format original post for display
        const formattedOriginalPost = this.createRepostFormService.formatOriginalPost(this.props.originalPost);

        return (
            <div className="create-repost-form" data-testid={testId}>
                <ModalStyled onClick={this.handleModalClick}>
                    {this.renderError()}

                    <FormStyled>
                        <UserAvatarPhoto userId={String(user?.id || '')} />
                        <div className="repost-input">
                            <textarea
                                value={repostData.text}
                                onChange={(e) => this.handleTextChange(e.target.value)}
                                placeholder={placeholder}
                                disabled={isDisabled || isLoading}
                                css={createRepostTextareaStyles(this.props.theme, minHeight)}
                                rows={3}
                            />
                        </div>
                    </FormStyled>

                    <div className="original-post-preview">
                        <PostCard
                            post={formattedOriginalPost}
                            isMenuHidden={true}
                        />
                    </div>

                    <div className="form-controls">
                        <button
                            className="submit-button"
                            onClick={this.handleSubmit}
                            disabled={isDisabled || !this.createRepostFormService.validateRepost(repostData) || isLoading || isSubmitting}
                        >
                            {isLoading || isSubmitting ? 'Reposting...' : 'Repost'}
                        </button>
                    </div>
                </ModalStyled>
            </div>
        );
    }
}

export default CreateRepostForm;
