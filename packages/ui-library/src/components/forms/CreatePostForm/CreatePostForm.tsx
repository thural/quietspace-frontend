import React from 'react';
import CloseButtonStyled from "@/shared/ui/components/utility/CloseButtonStyled";
import Conditional from "@/shared/ui/components/utility/Conditional";
import FormStyled from "@/shared/ui/components/utility/FormStyled";
import ModalStyled from "@/shared/ui/components/feedback/ModalStyled";
import Typography from "@/shared/ui/components/utility/Typography";
import { UserProfileAvatar } from "@/shared/ui/components";
import { BaseClassComponent } from "../../base/BaseClassComponent";
import { ICreatePostFormProps, ICreatePostFormState } from './interfaces/CreatePostForm';
import { FileInput, Image } from "@/shared/ui/components";
import { PiChartBarHorizontalFill } from "react-icons/pi";
import { createPostFormContainerStyles } from './CreatePostForm.styles';

/**
 * CreatePostForm Service - Handles form data management and operations
 */
class CreatePostFormService {
    private toggleForm: () => void;

    constructor(toggleForm: () => void) {
        this.toggleForm = toggleForm;
    }

    /**
     * Initialize form data
     */
    initializeForm(props: ICreatePostFormProps): ICreatePostFormState['formData'] {
        return {
            title: props.title || '',
            text: props.text || '',
            viewAccess: props.viewAccess || 'public',
            pollOptions: ['', '']
        };
    }

    /**
     * Handle input changes
     */
    handleInputChange(formData: ICreatePostFormState['formData'], field: string, value: string): ICreatePostFormState['formData'] {
        return {
            ...formData,
            [field]: value
        };
    }

    /**
     * Handle image upload
     */
    async handleImageUpload(file: File): Promise<string> {
        // TODO: Implement proper file upload logic
        return URL.createObjectURL(file);
    }

    /**
     * Handle poll option changes
     */
    handlePollOptionChange(formData: ICreatePostFormState['formData'], index: number, value: string): ICreatePostFormState['formData'] {
        const newOptions = [...(formData.pollOptions || ['', ''])];
        newOptions[index] = value;

        return {
            ...formData,
            pollOptions: newOptions
        };
    }

    /**
     * Add poll option
     */
    addPollOption(formData: ICreatePostFormState['formData']): ICreatePostFormState['formData'] {
        const newOptions = [...(formData.pollOptions || [])];
        newOptions.push('');

        return {
            ...formData,
            pollOptions: newOptions
        };
    }

    /**
     * Remove poll option
     */
    removePollOption(formData: ICreatePostFormState['formData'], index: number): ICreatePostFormState['formData'] {
        const newOptions = [...(formData.pollOptions || [])];
        newOptions.splice(index, 1);

        return {
            ...formData,
            pollOptions: newOptions
        };
    }

    /**
     * Validate form
     */
    validateForm(formData: ICreatePostFormState['formData']): boolean {
        return formData.text.trim().length > 0;
    }

    /**
     * Handle form submission
     */
    async handleSubmit(formData: ICreatePostFormState['formData'], userId?: string): Promise<void> {
        if (!this.validateForm(formData)) {
            throw new Error('Form validation failed');
        }

        // TODO: Implement actual post creation logic
        console.log('Creating post:', { ...formData, userId });
        this.toggleForm();
    }

    /**
     * Handle form errors
     */
    handleError(error: Error): void {
        console.error('CreatePostForm error:', error);
    }
}

/**
 * CreatePostForm Component - Class-based implementation
 * 
 * This component provides a form for users to create a new post. It includes 
 * fields for the post title, text, image upload, and polling options. The 
 * component manages user input and submits the post upon completion.
 * 
 * Converted to class-based component following enterprise patterns with proper state management
 * and lifecycle handling.
 * 
 * Extends BaseClassComponent for consistent architecture and error handling.
 * 
 * @param {ICreatePostFormProps} props - The component props.
 * @returns {JSX.Element} - The rendered CreatePostForm component.
 */
class CreatePostForm extends BaseClassComponent<ICreatePostFormProps, ICreatePostFormState> {
    private createPostFormService: CreatePostFormService;

    constructor(props: ICreatePostFormProps) {
        super(props);

        this.createPostFormService = new CreatePostFormService(props.toggleForm);

        this.state = {
            formData: this.createPostFormService.initializeForm(props),
            isSubmitting: false,
            hasError: false,
            error: null,
            showPollOptions: false,
            isMounted: false
        };
    }

    override componentDidMount(): void {
        this.setState({ isMounted: true });
    }

    override componentDidUpdate(prevProps: ICreatePostFormProps): void {
        if (prevProps.title !== this.props.title ||
            prevProps.text !== this.props.text ||
            prevProps.viewAccess !== this.props.viewAccess) {
            this.setState({
                formData: this.createPostFormService.initializeForm(this.props)
            });
        }
    }

    override componentWillUnmount(): void {
        this.setState({ isMounted: false });
    }

    /**
     * Handle form data changes
     */
    private handleInputChange = (field: string, value: string): void => {
        this.setState(prevState => ({
            formData: this.createPostFormService.handleInputChange(prevState.formData, field, value)
        }));
    };

    /**
     * Handle form submission
     */
    private handleSubmit = async (): Promise<void> => {
        try {
            this.setState({ isSubmitting: true, hasError: false, error: null });

            await this.createPostFormService.handleSubmit(this.state.formData, this.props.userId);

            this.setState({ isSubmitting: false });

        } catch (error) {
            this.createPostFormService.handleError(error as Error);
            this.setState({
                isSubmitting: false,
                hasError: true,
                error: error as Error
            });
        }
    };

    /**
     * Handle view access selection
     */
    private handleViewSelect = (option: string): void => {
        this.handleInputChange('viewAccess', option);
    };

    /**
     * Handle file upload
     */
    private handleFileChange = async (file: File | null): Promise<void> => {
        if (!file) return;

        try {
            const imageUrl = await this.createPostFormService.handleImageUpload(file);
            this.handleInputChange('imageUrl', imageUrl);
        } catch (error) {
            this.createPostFormService.handleError(error as Error);
            this.setState({
                hasError: true,
                error: error as Error
            });
        }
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
        this.setState(prevState => ({
            formData: this.createPostFormService.handlePollOptionChange(prevState.formData, index, value)
        }));
    };

    /**
     * Render error state
     */
    private renderError = (): React.ReactNode => {
        if (!this.state.hasError) return null;

        return (
            <div className="form-error">
                <p>Error: {this.state.error?.message}</p>
            </div>
        );
    };

    /**
     * Main render method
     */
    override render(): React.ReactNode {
        const { disabled = false, loading = false, testId, theme } = this.props;
        const { formData, isSubmitting, showPollOptions } = this.state;

        const styles = createPostFormContainerStyles(theme);

        // Mock view access options
        const viewAccessOptions = [
            { id: 'public', label: 'Public' },
            { id: 'friends', label: 'Friends' },
            { id: 'private', label: 'Private' }
        ];

        return (
            <div className={`${styles} create-post-form`} data-testid={testId}>
                <ModalStyled>
                    <CloseButtonStyled handleToggle={this.props.toggleForm} />
                    <Typography className="typography-center" type="h4">Create Post</Typography>
                    <UserProfileAvatar size="md" username={String(this.props.userId || '')} />
                    <FormStyled>
                        {this.renderError()}

                        <div className="title-input">
                            <input
                                type="text"
                                placeholder="Post title (optional)"
                                value={formData.title || ''}
                                onChange={(e) => this.handleInputChange('title', e.target.value)}
                                disabled={disabled || isSubmitting}
                            />
                        </div>

                        <div className="text-input">
                            <textarea
                                placeholder="What's on your mind?"
                                value={formData.text}
                                onChange={(e) => this.handleInputChange('text', e.target.value)}
                                disabled={disabled || isSubmitting}
                                rows={7}
                            />
                        </div>

                        {formData.imageUrl && (
                            <div className="image-preview">
                                <Image
                                    radius="md"
                                    width="auto"
                                    fit="scale-down"
                                    src={formData.imageUrl}
                                />
                            </div>
                        )}

                        {showPollOptions && (
                            <div className="poll-form">
                                <h5>Poll Options</h5>
                                {formData.pollOptions?.map((option, index) => (
                                    <input
                                        key={index}
                                        type="text"
                                        placeholder={`Option ${index + 1}`}
                                        value={option}
                                        onChange={(e) => this.handlePollOptionChange(index, e.target.value)}
                                        disabled={disabled || isSubmitting}
                                    />
                                ))}
                            </div>
                        )}

                        <div className="form-controls">
                            <button
                                className="submit-button"
                                onClick={this.handleSubmit}
                                disabled={!this.createPostFormService.validateForm(formData) || disabled || loading || isSubmitting}
                            >
                                {loading || isSubmitting ? 'Posting...' : 'Post'}
                            </button>

                            <div className="form-actions">
                                <select
                                    value={formData.viewAccess}
                                    onChange={(e) => this.handleViewSelect(e.target.value)}
                                    disabled={disabled || isSubmitting}
                                >
                                    {viewAccessOptions.map(option => (
                                        <option key={option.id} value={option.id}>
                                            {option.label}
                                        </option>
                                    ))}
                                </select>

                                <Conditional isEnabled={!formData.imageUrl}>
                                    <PiChartBarHorizontalFill
                                        className="cursor-pointer"
                                        onClick={this.togglePoll}
                                    />
                                </Conditional>

                                <Conditional isEnabled={!showPollOptions}>
                                    <FileInput
                                        placeholder="add photo"
                                        onChange={this.handleFileChange}
                                    />
                                </Conditional>
                            </div>
                        </div>
                    </FormStyled>
                </ModalStyled>
            </div>
        );
    }
}

export default CreatePostForm;
