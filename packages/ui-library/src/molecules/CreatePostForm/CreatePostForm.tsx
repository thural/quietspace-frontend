import React, { PureComponent, ReactNode } from 'react';
import { ThemeTokens } from '@quiet-space/core-theming';
import { CloseButtonStyled } from "../../utility";
import Conditional from "../../utility/Conditional";
import FormStyled from "../../utility/FormStyled";
import ModalStyled from "../../feedback/ModalStyled";
import Typography from "../../utility/Typography";
import { UserProfileAvatar } from "../../user/UserProfileAvatar";
import FileInput from "../../interactive/FileInput";
import Image from "../../display/Image";
import { PiChartBarHorizontalFill } from "react-icons/pi";

/**
 * Extended props for CreatePostForm presentational component
 */
interface ICreatePostFormPresentationalProps {
    formData: {
        title: string;
        text: string;
        viewAccess: string;
        imageUrl?: string;
        pollOptions?: string[];
    };
    isSubmitting: boolean;
    hasError: boolean;
    error: Error | null;
    showPollOptions: boolean;
    onInputChange: (field: string, value: string) => void;
    onSubmit: () => void;
    onFileChange: (file: File | null) => Promise<void>;
    onViewSelect: (option: string) => void;
    onTogglePoll: () => void;
    onPollOptionChange: (index: number, value: string) => void;
    onAddPollOption: () => void;
    onRemovePollOption: (index: number) => void;
    onClearError: () => void;
    disabled?: boolean;
    loading?: boolean;
    testId?: string;
    theme: ThemeTokens;
    toggleForm: () => void;
    userId?: string;
}

/**
 * CreatePostForm presentational component for post creation.
 * 
 * Pure component that handles only UI rendering without business logic.
 * All state and business logic is managed by CreatePostFormContainer.
 */
export class CreatePostForm extends PureComponent<ICreatePostFormPresentationalProps> {
    static displayName = 'CreatePostForm';

    /**
     * Render error state
     */
    private renderError = (): ReactNode => {
        const { hasError, error, onClearError } = this.props;

        if (!hasError || !error) {
            return null;
        }

        return (
            <div className="form-error">
                <p>Error: {error.message}</p>
                <button onClick={onClearError} style={{ marginLeft: '10px' }}>
                    Dismiss
                </button>
            </div>
        );
    };

    /**
     * Main render method
     */
    render(): ReactNode {
        const {
            formData,
            isSubmitting,
            showPollOptions,
            onInputChange,
            onSubmit,
            onFileChange,
            onViewSelect,
            onTogglePoll,
            onPollOptionChange,
            onAddPollOption,
            onRemovePollOption,
            disabled = false,
            loading = false,
            testId,
            theme,
            toggleForm,
            userId
        } = this.props;

        // Mock view access options
        const viewAccessOptions = [
            { id: 'public', label: 'Public' },
            { id: 'friends', label: 'Friends' },
            { id: 'private', label: 'Private' }
        ];

        return (
            <div
                className="create-post-form"
                data-testid={testId}
                style={{
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    padding: '16px',
                    backgroundColor: theme?.background || 'white'
                }}
            >
                <ModalStyled>
                    <CloseButtonStyled handleToggle={toggleForm} />
                    <Typography
                        className="typography-center"
                        type="h4"
                        style={{ textAlign: 'center', marginBottom: '16px' }}
                    >
                        Create Post
                    </Typography>
                    <UserProfileAvatar
                        size="md"
                        name={String(userId || '')}
                    />
                    <FormStyled>
                        {this.renderError()}

                        <div className="title-input" style={{ marginBottom: '12px' }}>
                            <input
                                type="text"
                                placeholder="Post title (optional)"
                                value={formData.title || ''}
                                onChange={(e) => onInputChange('title', e.target.value)}
                                disabled={disabled || isSubmitting}
                                style={{
                                    width: '100%',
                                    padding: '8px',
                                    border: '1px solid #d1d5db',
                                    borderRadius: '4px'
                                }}
                            />
                        </div>

                        <div className="text-input" style={{ marginBottom: '12px' }}>
                            <textarea
                                placeholder="What's on your mind?"
                                value={formData.text}
                                onChange={(e) => onInputChange('text', e.target.value)}
                                disabled={disabled || isSubmitting}
                                rows={7}
                                style={{
                                    width: '100%',
                                    padding: '8px',
                                    border: '1px solid #d1d5db',
                                    borderRadius: '4px',
                                    resize: 'vertical'
                                }}
                            />
                        </div>

                        {formData.imageUrl && (
                            <div className="image-preview" style={{ marginBottom: '12px' }}>
                                <Image
                                    radius="md"
                                    width="auto"
                                    fit="scale-down"
                                    src={formData.imageUrl}
                                />
                            </div>
                        )}

                        {showPollOptions && (
                            <div className="poll-form" style={{ marginBottom: '12px' }}>
                                <h5 style={{ marginBottom: '8px' }}>Poll Options</h5>
                                {formData.pollOptions?.map((option, index) => (
                                    <input
                                        key={index}
                                        type="text"
                                        placeholder={`Option ${index + 1}`}
                                        value={option}
                                        onChange={(e) => onPollOptionChange(index, e.target.value)}
                                        disabled={disabled || isSubmitting}
                                        style={{
                                            width: '100%',
                                            padding: '8px',
                                            border: '1px solid #d1d5db',
                                            borderRadius: '4px',
                                            marginBottom: '8px'
                                        }}
                                    />
                                ))}
                                <button
                                    onClick={onAddPollOption}
                                    disabled={disabled || isSubmitting}
                                    style={{
                                        padding: '8px 16px',
                                        backgroundColor: '#3b82f6',
                                        color: 'white',
                                        border: 'none',
                                        borderRadius: '4px',
                                        cursor: 'pointer'
                                    }}
                                >
                                    Add Option
                                </button>
                            </div>
                        )}

                        <div className="form-controls" style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                            <button
                                className="submit-button"
                                onClick={onSubmit}
                                disabled={!formData.text.trim() || disabled || loading || isSubmitting}
                                style={{
                                    padding: '12px 24px',
                                    backgroundColor: formData.text.trim() ? '#3b82f6' : '#9ca3af',
                                    color: 'white',
                                    border: 'none',
                                    borderRadius: '4px',
                                    cursor: formData.text.trim() ? 'pointer' : 'not-allowed'
                                }}
                            >
                                {loading || isSubmitting ? 'Posting...' : 'Post'}
                            </button>

                            <select
                                value={formData.viewAccess}
                                onChange={(e) => onViewSelect(e.target.value)}
                                disabled={disabled || isSubmitting}
                                style={{
                                    padding: '8px',
                                    border: '1px solid #d1d5db',
                                    borderRadius: '4px'
                                }}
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
                                    onClick={onTogglePoll}
                                    style={{ cursor: 'pointer', fontSize: '20px' }}
                                />
                            </Conditional>

                            <Conditional isEnabled={!showPollOptions}>
                                <FileInput
                                    placeholder="add photo"
                                    onChange={onFileChange}
                                />
                            </Conditional>
                        </div>
                    </FormStyled>
                </ModalStyled>
            </div>
        );
    }
}

export default CreatePostForm;
