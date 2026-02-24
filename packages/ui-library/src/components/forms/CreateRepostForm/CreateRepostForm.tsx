import React, { PureComponent, ReactNode } from 'react';
import { ICreateRepostFormProps } from './interfaces/CreateRepostForm';

/**
 * Extended props for CreateRepostForm presentational component
 */
interface ICreateRepostFormPresentationalProps {
    originalPost: any;
    user: any;
    repostData?: {
        text: string;
        originalPostId: string;
    };
    isLoading?: boolean;
    hasError?: boolean;
    error?: Error | null;
    isValid?: boolean;
    isSubmitting?: boolean;
    isDisabled?: boolean;
    minHeight?: string;
    placeholder?: string;
    onTextChange?: (text: string) => void;
    onSubmit?: (e: React.FormEvent) => void;
    onToggleForm?: () => void;
    onClearError?: () => void;
    onClearLoading?: () => void;
    testId?: string;
}

/**
 * CreateRepostForm presentational component for repost creation.
 * 
 * Pure component that handles only UI rendering without business logic.
 * All state and business logic is managed by CreateRepostFormContainer.
 */
export class CreateRepostForm extends PureComponent<ICreateRepostFormPresentationalProps> {
    static displayName = 'CreateRepostForm';

    /**
     * Render loading state
     */
    private renderLoadingState = (): ReactNode => (
        <div style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '2rem'
        }}>
            <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                backgroundColor: '#e5e7eb',
                animation: 'spin 1s linear infinite'
            }}></div>
            <span style={{ marginLeft: '10px' }}>Creating repost...</span>
        </div>
    );

    /**
     * Render error state
     */
    private renderErrorState = (): ReactNode => {
        const { error, onClearError } = this.props;

        if (!error) return null;

        return (
            <div style={{
                padding: '1rem',
                backgroundColor: '#fef2f2',
                border: '1px solid #fecaca',
                borderRadius: '4px',
                color: '#dc2626',
                marginBottom: '1rem'
            }}>
                <p>Error: {error.message}</p>
                <button
                    onClick={onClearError}
                    style={{
                        marginTop: '0.5rem',
                        padding: '4px 8px',
                        backgroundColor: '#ef4444',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer'
                    }}
                >
                    Clear Error
                </button>
            </div>
        );
    };

    /**
     * Render user avatar
     */
    private renderUserAvatar = (): ReactNode => {
        const { user } = this.props;

        return (
            <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                backgroundColor: '#3b82f6',
                color: 'white',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '16px',
                fontWeight: 'bold',
                marginRight: '12px',
                flexShrink: 0
            }}>
                {user?.avatar ? (
                    <img
                        src={user.avatar}
                        alt={user.name || 'User'}
                        style={{
                            width: '100%',
                            height: '100%',
                            borderRadius: '50%',
                            objectFit: 'cover'
                        }}
                    />
                ) : (
                    <span>{user?.name?.charAt(0)?.toUpperCase() || 'U'}</span>
                )}
            </div>
        );
    };

    /**
     * Render original post preview
     */
    private renderOriginalPost = (): ReactNode => {
        const { originalPost } = this.props;

        return (
            <div style={{
                backgroundColor: '#f9fafb',
                border: '1px solid #e5e7eb',
                borderRadius: '8px',
                padding: '12px',
                marginBottom: '16px'
            }}>
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    marginBottom: '8px',
                    fontSize: '12px',
                    color: '#6b7280'
                }}>
                    <span>Reposting from </span>
                    <strong style={{ marginLeft: '4px', color: '#111827' }}>
                        {originalPost?.authorName || 'Unknown'}
                    </strong>
                </div>

                <div style={{
                    color: '#374151',
                    fontSize: '14px',
                    lineHeight: '1.5'
                }}>
                    {originalPost?.content || originalPost?.text || 'No content available'}
                </div>

                {originalPost?.createdAt && (
                    <div style={{
                        marginTop: '8px',
                        fontSize: '11px',
                        color: '#9ca3af'
                    }}>
                        {new Date(originalPost.createdAt).toLocaleDateString()} at{' '}
                        {new Date(originalPost.createdAt).toLocaleTimeString()}
                    </div>
                )}
            </div>
        );
    };

    /**
     * Render textarea input
     */
    private renderTextarea = (): ReactNode => {
        const {
            repostData = { text: '', originalPostId: '' },
            isLoading,
            isDisabled,
            minHeight = '120px',
            placeholder = 'Share your thoughts...',
            onTextChange
        } = this.props;

        return (
            <textarea
                value={repostData.text}
                onChange={(e) => onTextChange?.(e.target.value)}
                placeholder={placeholder}
                disabled={isLoading || isDisabled}
                style={{
                    width: '100%',
                    minHeight,
                    padding: '12px',
                    border: '1px solid #d1d5db',
                    borderRadius: '8px',
                    fontSize: '14px',
                    lineHeight: '1.5',
                    resize: 'vertical',
                    outline: 'none',
                    backgroundColor: isDisabled ? '#f9fafb' : 'white',
                    color: isDisabled ? '#9ca3af' : '#111827',
                    cursor: isDisabled ? 'not-allowed' : 'text'
                }}
                onFocus={(e) => {
                    if (!isDisabled) {
                        e.currentTarget.style.borderColor = '#3b82f6';
                        e.currentTarget.style.boxShadow = '0 0 0 3px rgba(59, 130, 246, 0.1)';
                    }
                }}
                onBlur={(e) => {
                    if (!isDisabled) {
                        e.currentTarget.style.borderColor = '#d1d5db';
                        e.currentTarget.style.boxShadow = 'none';
                    }
                }}
            />
        );
    };

    /**
     * Render form actions
     */
    private renderFormActions = (): ReactNode => {
        const {
            isValid = false,
            isSubmitting,
            isDisabled,
            onSubmit,
            onToggleForm,
            onClearLoading
        } = this.props;

        return (
            <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginTop: '16px'
            }}>
                <button
                    type="button"
                    onClick={onToggleForm}
                    disabled={isSubmitting}
                    style={{
                        padding: '8px 16px',
                        backgroundColor: 'transparent',
                        color: '#6b7280',
                        border: '1px solid #d1d5db',
                        borderRadius: '6px',
                        fontSize: '14px',
                        cursor: isSubmitting ? 'not-allowed' : 'pointer',
                        opacity: isSubmitting ? 0.5 : 1
                    }}
                >
                    Cancel
                </button>

                <div style={{ display: 'flex', gap: '8px' }}>
                    {isSubmitting && (
                        <button
                            type="button"
                            onClick={onClearLoading}
                            style={{
                                padding: '8px 16px',
                                backgroundColor: '#6b7280',
                                color: 'white',
                                border: 'none',
                                borderRadius: '6px',
                                fontSize: '14px',
                                cursor: 'pointer'
                            }}
                        >
                            Cancel
                        </button>
                    )}

                    <button
                        type="submit"
                        disabled={!isValid || isSubmitting || isDisabled}
                        onClick={onSubmit}
                        style={{
                            padding: '8px 16px',
                            backgroundColor: isValid && !isSubmitting && !isDisabled ? '#3b82f6' : '#d1d5db',
                            color: isValid && !isSubmitting && !isDisabled ? 'white' : '#9ca3af',
                            border: 'none',
                            borderRadius: '6px',
                            fontSize: '14px',
                            fontWeight: '500',
                            cursor: (isValid && !isSubmitting && !isDisabled) ? 'pointer' : 'not-allowed',
                            opacity: (isValid && !isSubmitting && !isDisabled) ? 1 : 0.6
                        }}
                    >
                        {isSubmitting ? 'Posting...' : 'Repost'}
                    </button>
                </div>
            </div>
        );
    };

    /**
     * Main render method
     */
    render(): ReactNode {
        const {
            isLoading,
            hasError,
            error,
            onSubmit,
            testId
        } = this.props;

        if (isLoading) return this.renderLoadingState();
        if (hasError && error) return this.renderErrorState();

        return (
            <div
                style={{
                    backgroundColor: 'white',
                    border: '1px solid #e5e7eb',
                    borderRadius: '12px',
                    padding: '20px',
                    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'
                }}
                data-testid={testId}
            >
                <form onSubmit={(e) => onSubmit?.(e)}>
                    {this.renderOriginalPost()}

                    <div style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        marginBottom: '16px'
                    }}>
                        {this.renderUserAvatar()}

                        <div style={{ flex: 1 }}>
                            {this.renderTextarea()}
                        </div>
                    </div>

                    {this.renderFormActions()}
                </form>
            </div>
        );
    }
}

export default CreateRepostForm;
