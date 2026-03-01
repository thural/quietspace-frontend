/** @jsx jsx */
/** @jsxFrag */
import { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { CommentCard } from '../../../../../../ui-library/src/molecules';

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
 * Enterprise comment component using CommentCard molecule for
 * consistent styling and functionality. Follows class-based
 * architecture with proper error boundaries and theme integration.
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

        // Convert CommentResponse to CommentCard CommentData format
        const commentData = {
            id: comment.id,
            content: comment.content,
            author: {
                id: comment.authorId,
                name: comment.authorName
            },
            createdAt: comment.createdAt,
            updatedAt: comment.updatedAt,
            isOwner: false, // TODO: Determine ownership from user context
            likeCount: 0, // TODO: Get from comment data
            isLiked: false, // TODO: Get from comment data
            replyCount: 0, // TODO: Get from comment data
            postId: comment.postId,
            authorId: comment.authorId,
            authorName: comment.authorName
        };

        return (
            <div className={className} data-testid={testId}>
                <CommentCard
                    comment={commentData}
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
