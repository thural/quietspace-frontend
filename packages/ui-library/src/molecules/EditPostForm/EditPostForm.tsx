import React, { PureComponent, ReactNode } from 'react';
import { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Extended props for EditPostForm presentational component
 */
interface IEditPostFormPresentationalProps {
    post: any;
    user: any;
    formData?: any;
    postData?: {
        title: string;
        content: string;
        id: string;
    };
    isLoading?: boolean;
    hasError?: boolean;
    error?: Error | null;
    isMounted?: boolean;
    onFieldChange?: (field: string, value: string) => void;
    onSubmit?: (e: React.FormEvent) => void;
    onModalClick?: (e: React.MouseEvent) => void;
    onClearError?: () => void;
    onValidatePost?: () => boolean;
    onCancel?: () => void;
    isSubmitting?: boolean;
    isDisabled?: boolean;
    minHeight?: string;
    placeholder?: string;
    showTitle?: boolean;
    theme: ThemeTokens;
    testId?: string;
}

/**
 * EditPostForm presentational component for post editing.
 * 
 * Pure component that handles only UI rendering without business logic.
 * All state and business logic is managed by EditPostFormContainer.
 */
export class EditPostForm extends PureComponent<IEditPostFormPresentationalProps> {
    static displayName = 'EditPostForm';

    /**
     * Render loading state
     */
    private renderLoading = (): ReactNode => (
        <div style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '2rem'
        }}>
            <div style={{
                border: '2px solid #3b82f6',
                borderRadius: '50%',
                width: '20px',
                height: '20px',
                borderTop: '2px solid transparent',
                animation: 'spin 1s linear infinite'
            }}></div>
            <span style={{ marginLeft: '10px' }}>Loading...</span>
        </div>
    );

    /**
     * Render error state
     */
    private renderError = (): ReactNode => {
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
                        marginLeft: '10px',
                        padding: '4px 8px',
                        backgroundColor: '#dc2626',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer'
                    }}
                >
                    Dismiss
                </button>
            </div>
        );
    };

    /**
     * Render close button
     */
    private renderCloseButton = (): ReactNode => {
        const { onCancel } = this.props;

        return (
            <button
                onClick={onCancel}
                style={{
                    position: 'absolute',
                    top: '10px',
                    right: '10px',
                    background: 'none',
                    border: 'none',
                    fontSize: '20px',
                    cursor: 'pointer',
                    color: '#6b7280'
                }}
            >
                ×
            </button>
        );
    };

    /**
     * Main render method
     */
    render(): ReactNode {
        const {
            user,
            postData,
            formData = {},
            isSubmitting = false,
            isDisabled = false,
            minHeight = "3rem",
            placeholder = "What's on your mind?",
            showTitle = true,
            testId,
            theme,
            onFieldChange,
            onSubmit,
            onModalClick,
            onCancel,
            isLoading,
            hasError,
            error
        } = this.props;

        if (isLoading) return this.renderLoading();
        if (hasError) return this.renderError();

        return (
            <div
                style={{
                    position: 'relative',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    padding: '16px',
                    backgroundColor: theme?.background || 'white',
                    minHeight: minHeight
                }}
                data-testid={testId}
                onClick={onModalClick}
            >
                {this.renderCloseButton()}

                <h4 style={{
                    textAlign: 'center',
                    marginBottom: '16px',
                    marginTop: '0',
                    color: theme?.text || '#111827'
                }}>
                    Edit Post
                </h4>

                {/* User Avatar */}
                <div style={{
                    display: 'flex',
                    justifyContent: 'center',
                    marginBottom: '16px'
                }}>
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
                        fontWeight: 'bold'
                    }}>
                        {user?.username?.charAt(0)?.toUpperCase() || 'U'}
                    </div>
                </div>

                <form onSubmit={onSubmit} style={{ width: '100%' }}>
                    {showTitle && (
                        <div style={{ marginBottom: '12px' }}>
                            <input
                                type="text"
                                placeholder="Post title (optional)"
                                value={formData.title || postData?.title || ''}
                                onChange={(e) => onFieldChange?.('title', e.target.value)}
                                disabled={isDisabled}
                                style={{
                                    width: '100%',
                                    padding: '8px',
                                    border: '1px solid #d1d5db',
                                    borderRadius: '4px',
                                    fontSize: '14px'
                                }}
                            />
                        </div>
                    )}

                    <div style={{ marginBottom: '16px' }}>
                        <textarea
                            value={formData.content || postData?.content}
                            onChange={(e) => onFieldChange?.('content', e.target.value)}
                            placeholder={placeholder}
                            disabled={isDisabled}
                            rows={5}
                            style={{
                                width: '100%',
                                padding: '8px',
                                border: '1px solid #d1d5db',
                                borderRadius: '4px',
                                fontSize: '14px',
                                resize: 'vertical',
                                fontFamily: 'inherit'
                            }}
                        />
                    </div>

                    <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
                        <button
                            type="button"
                            style={{
                                padding: '12px 24px',
                                backgroundColor: '#6b7280',
                                color: 'white',
                                border: 'none',
                                borderRadius: '4px',
                                cursor: 'pointer',
                                fontSize: '14px'
                            }}
                            onClick={onCancel}
                            disabled={isSubmitting}
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            style={{
                                padding: '12px 24px',
                                backgroundColor: postData?.content?.trim() ? '#3b82f6' : '#9ca3af',
                                color: 'white',
                                border: 'none',
                                borderRadius: '4px',
                                cursor: postData?.content?.trim() ? 'pointer' : 'not-allowed',
                                fontSize: '14px'
                            }}
                            disabled={isDisabled || !postData?.content?.trim() || isSubmitting}
                        >
                            {isSubmitting ? 'Updating...' : 'Update Post'}
                        </button>
                    </div>
                </form>
            </div>
        );
    }
}

export default EditPostForm;
