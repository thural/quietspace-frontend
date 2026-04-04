/** @jsx jsx */
import { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

// Temporary CommentWrapper component until UI-Library is built
const CommentWrapper = ({
    comment,
    theme,
    className,
    testId,
    showAvatar = true,
    showTimestamp = true,
    showLikeButton = true,
    showReplyButton = true,
    showEditControls = true,
    onLike,
    onReply,
    onEdit,
    onDelete,
    onAuthorClick,
    onClick
}: {
    comment: any;
    theme: ThemeTokens;
    className?: string;
    testId?: string;
    showAvatar?: boolean;
    showTimestamp?: boolean;
    showLikeButton?: boolean;
    showReplyButton?: boolean;
    showEditControls?: boolean;
    onLike?: (commentId: string) => void;
    onReply?: (commentId: string) => void;
    onEdit?: (commentId: string) => void;
    onDelete?: (commentId: string) => void;
    onAuthorClick?: (authorId: string) => void;
    onClick?: (comment: any) => void;
}): ReactNode => {
    return (
        <div
            className={css`
        display: flex;
        flex-direction: column;
        gap: ${theme.spacing.md};
        padding: ${theme.spacing.lg};
        background: ${theme.colors.background.primary};
        border-radius: ${theme.radius.md};
        border: 1px solid ${theme.colors.border.light};
        transition: all 0.2s ease;
        
        ${className || ''}
      `}
            data-testid={testId}
            data-component="CommentWrapper"
            onClick={() => onClick?.(comment)}
        >
            {/* Header: Avatar + Author + Timestamp */}
            <div className={css`
        display: flex;
        align-items: flex-start;
        gap: ${theme.spacing.md};
      `}>
                {showAvatar && (
                    <div
                        className={css`
              width: 40px;
              height: 40px;
              background: ${theme.colors.brand[500]};
              border-radius: 50%;
              display: flex;
              align-items: center;
              justify-content: center;
              color: white;
              font-weight: 500;
              font-size: 14px;
              flex-shrink: 0;
              cursor: ${onAuthorClick ? 'pointer' : 'default'};
              transition: transform 0.2s ease;
              
              ${onAuthorClick ? `
                &:hover {
                  transform: scale(1.05);
                }
              ` : ''}
            `}
                        onClick={() => onAuthorClick?.(comment.authorId)}
                        data-testid="author-avatar"
                        aria-label={`Author: ${comment.authorName}`}
                    >
                        {comment.authorName.charAt(0).toUpperCase()}
                    </div>
                )}

                <div className={css`
          display: flex;
          flex-direction: column;
          flex: 1;
          min-width: 0;
        `}>
                    {/* Author name */}
                    <h6 className={css`
            margin: 0;
            color: ${theme.colors.text.primary};
            font-weight: ${theme.typography.fontWeight.semibold};
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
            font-size: ${theme.typography.fontSize.md};
            cursor: ${onAuthorClick ? 'pointer' : 'default'};
            
            &:hover {
              color: ${onAuthorClick ? theme.colors.brand[600] : theme.colors.text.primary};
            }
          `}
                        onClick={() => onAuthorClick?.(comment.authorId)}
                    >
                        {comment.authorName}
                    </h6>

                    {/* Timestamp */}
                    {showTimestamp && (
                        <span className={css`
              margin: ${theme.spacing.xs} 0 0 0;
              color: ${theme.colors.text.secondary};
              font-size: ${theme.typography.fontSize.xs};
            `}>
                            {new Date(comment.createdAt).toLocaleString()}
                        </span>
                    )}
                </div>
            </div>

            {/* Content */}
            <div className={css`
        margin-left: ${showAvatar ? '52px' : '0'};
      `}>
                <p className={css`
          margin: 0;
          color: ${theme.colors.text.primary};
          line-height: ${theme.typography.lineHeight.relaxed};
          white-space: pre-wrap;
          word-break: break-word;
          font-size: ${theme.typography.fontSize.base};
        `}>
                    {comment.content}
                </p>
            </div>

            {/* Actions */}
            {(showLikeButton || showReplyButton || showEditControls) && (
                <div className={css`
          display: flex;
          align-items: center;
          gap: ${theme.spacing.sm};
          margin-left: ${showAvatar ? '52px' : '0'};
          margin-top: ${theme.spacing.sm};
        `}>
                    {showLikeButton && (
                        <button
                            onClick={() => onLike?.(comment.id)}
                            className={css`
                display: flex;
                align-items: center;
                justify-content: center;
                padding: ${theme.spacing.xs} ${theme.spacing.sm};
                border: none;
                border-radius: ${theme.radius.sm};
                background: transparent;
                color: ${theme.colors.text.secondary};
                cursor: pointer;
                transition: all 0.2s ease;
                font-size: ${theme.typography.fontSize.sm};
                
                &:hover {
                  background: ${theme.colors.background.secondary};
                  color: ${theme.colors.text.primary};
                }
                
                &:focus-visible {
                  outline: 2px solid ${theme.colors.brand[500]};
                  outline-offset: 2px;
                }
              `}
                            data-testid="like-button"
                            aria-label="Like comment"
                        >
                            🤍
                        </button>
                    )}

                    {showReplyButton && (
                        <button
                            onClick={() => onReply?.(comment.id)}
                            className={css`
                display: flex;
                align-items: center;
                justify-content: center;
                padding: ${theme.spacing.xs} ${theme.spacing.sm};
                border: none;
                border-radius: ${theme.radius.sm};
                background: transparent;
                color: ${theme.colors.text.secondary};
                cursor: pointer;
                transition: all 0.2s ease;
                font-size: ${theme.typography.fontSize.sm};
                
                &:hover {
                  background: ${theme.colors.background.secondary};
                  color: ${theme.colors.text.primary};
                }
                
                &:focus-visible {
                  outline: 2px solid ${theme.colors.brand[500]};
                  outline-offset: 2px;
                }
              `}
                            data-testid="reply-button"
                            aria-label="Reply to comment"
                        >
                            💬
                        </button>
                    )}

                    {showEditControls && (
                        <div className={css`
              display: flex;
              align-items: center;
              gap: ${theme.spacing.xs};
            `}>
                            <button
                                onClick={() => onEdit?.(comment.id)}
                                className={css`
                  display: flex;
                  align-items: center;
                  justify-content: center;
                  padding: ${theme.spacing.xs} ${theme.spacing.sm};
                  border: none;
                  border-radius: ${theme.radius.sm};
                  background: transparent;
                  color: ${theme.colors.text.secondary};
                  cursor: pointer;
                  transition: all 0.2s ease;
                  font-size: ${theme.typography.fontSize.sm};
                  
                  &:hover {
                    background: ${theme.colors.background.secondary};
                    color: ${theme.colors.text.primary};
                  }
                  
                  &:focus-visible {
                    outline: 2px solid ${theme.colors.brand[500]};
                    outline-offset: 2px;
                  }
                `}
                                data-testid="edit-button"
                                aria-label="Edit comment"
                            >
                                ✏️
                            </button>

                            <button
                                onClick={() => onDelete?.(comment.id)}
                                className={css`
                  display: flex;
                  align-items: center;
                  justify-content: center;
                  padding: ${theme.spacing.xs} ${theme.spacing.sm};
                  border: none;
                  border-radius: ${theme.radius.sm};
                  background: transparent;
                  color: ${theme.colors.semantic.error};
                  cursor: pointer;
                  transition: all 0.2s ease;
                  font-size: ${theme.typography.fontSize.sm};
                  
                  &:hover {
                    background: ${theme.colors.semantic.error}20;
                  }
                  
                  &:focus-visible {
                    outline: 2px solid ${theme.colors.semantic.error};
                    outline-offset: 2px;
                  }
                `}
                                data-testid="delete-button"
                                aria-label="Delete comment"
                            >
                                🗑️
                            </button>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

// Define CommentResponse locally to avoid import issues
interface CommentResponse {
    id: string;
    content: string;
    postId: string;
    authorId: string;
    authorName: string;
    createdAt: string;
    updatedAt?: string;
}

interface ICommentProps {
    comment: CommentResponse;
    theme: ThemeTokens;
    className?: string;
    testId?: string;
    onLike?: (commentId: string) => void;
    onReply?: (commentId: string) => void;
    onEdit?: (commentId: string) => void;
    onDelete?: (commentId: string) => void;
    onAuthorClick?: (authorId: string) => void;
}

interface ICommentState {
    error?: Error | null;
}

/**
 * Comment Class Component
 * 
 * Enhanced Comment component now uses the revolutionary UI-Library CommentWrapper component
 * with atomic architecture and generalized patterns.
 */
class Comment extends PureComponent<ICommentProps, ICommentState> {
    constructor(props: ICommentProps) {
        super(props);

        this.state = {
            error: null
        };
    }

    public override componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
        console.error('Comment caught an error:', error, errorInfo);
        this.setState({ error });
    }

    /**
     * Handle like action
     */
    private handleLike = (commentId: string): void => {
        if (this.props.onLike) {
            this.props.onLike(commentId);
        }
    };

    /**
     * Handle reply action
     */
    private handleReply = (commentId: string): void => {
        if (this.props.onReply) {
            this.props.onReply(commentId);
        }
    };

    /**
     * Handle edit action
     */
    private handleEdit = (commentId: string): void => {
        if (this.props.onEdit) {
            this.props.onEdit(commentId);
        }
    };

    /**
     * Handle delete action
     */
    private handleDelete = (commentId: string): void => {
        if (this.props.onDelete) {
            this.props.onDelete(commentId);
        }
    };

    /**
     * Handle author click
     */
    private handleAuthorClick = (authorId: string): void => {
        if (this.props.onAuthorClick) {
            this.props.onAuthorClick(authorId);
        }
    };

    /**
     * Handle comment click
     */
    private handleCommentClick = (comment: CommentResponse): void => {
        console.log('Comment clicked:', comment.id);
    };

    /**
     * Render error state
     */
    private renderError = (error: Error): ReactNode => (
        <div className={css`
            display: flex;
            align-items: center;
            justify-content: center;
            min-height: 100px;
            background: ${this.props.theme.colors.semantic.error};
            color: ${this.props.theme.colors.text.inverse};
            border-radius: ${this.props.theme.radius.md};
            padding: ${this.props.theme.spacing.lg};
        `}>
            <div className={css`
                text-align: center;
            `}>
                <h3 className={css`
                    font-size: ${this.props.theme.typography.fontSize.lg};
                    font-weight: ${this.props.theme.typography.fontWeight.semibold};
                    color: ${this.props.theme.colors.text.inverse};
                    margin: 0 0 ${this.props.theme.spacing.sm} 0;
                `}>🚨 Comment Error</h3>

                <p className={css`
                    font-size: ${this.props.theme.typography.fontSize.base};
                    color: ${this.props.theme.colors.text.inverse};
                    margin: 0 0 ${this.props.theme.spacing.md} 0;
                    line-height: ${this.props.theme.typography.lineHeight.relaxed};
                `}>
                    {error.message}
                </p>

                <button
                    onClick={() => window.location.reload()}
                    className={css`
                        padding: ${this.props.theme.spacing.sm} ${this.props.theme.spacing.md};
                        background: ${this.props.theme.colors.brand[500]};
                        color: ${this.props.theme.colors.text.inverse};
                        border: none;
                        border-radius: ${this.props.theme.radius.sm};
                        font-size: ${this.props.theme.typography.fontSize.sm};
                        font-weight: ${this.props.theme.typography.fontWeight.medium};
                        cursor: pointer;
                        transition: all 0.2s ease;
                        
                        &:hover {
                            background: ${this.props.theme.colors.brand[600]};
                        }
                    `}
                >
                    🔄 Reload
                </button>
            </div>
        </div>
    );

    public override render(): ReactNode {
        const { comment, theme, className, testId } = this.props;
        const { error } = this.state;

        if (error) {
            return this.renderError(error);
        }

        return (
            <div className={className} data-testid={testId}>
                <CommentWrapper
                    comment={comment}
                    theme={theme}
                    showAvatar={true}
                    showTimestamp={true}
                    showLikeButton={true}
                    showReplyButton={true}
                    showEditControls={true}
                    onLike={this.handleLike}
                    onReply={this.handleReply}
                    onEdit={this.handleEdit}
                    onDelete={this.handleDelete}
                    onAuthorClick={this.handleAuthorClick}
                    onClick={this.handleCommentClick}
                />
            </div>
        );
    }
}

export default Comment;
