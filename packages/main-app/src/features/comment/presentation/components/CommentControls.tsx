/** @jsx jsx */
/** @jsxFrag */
import { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';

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

interface ICommentControlsProps {
    comment: CommentResponse;
    isOwner?: boolean;
    isLiked?: boolean;
    onLike?: () => void;
    onReply?: () => void;
    onDelete?: () => void;
    onEdit?: () => void;
}

interface ICommentControlsState {
    error?: Error | null;
}

/**
 * CommentControls Class Component
 * 
 * Enterprise comment controls component with like, reply, edit, and delete functionality.
 */
class CommentControls extends PureComponent<ICommentControlsProps, ICommentControlsState> {
  constructor(props: ICommentControlsProps) {
    super(props);
    
    this.state = {
      error: null
    };
  }

  public override componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
    console.error('CommentControls caught an error:', error, errorInfo);
    this.setState({ error });
  }

  /**
   * Handle like action
   */
  private handleLike = (): void => {
    const { onLike, comment } = this.props;
    console.log(`${this.props.isLiked ? 'Unlike' : 'Like'} clicked for comment:`, comment.id);
    onLike?.();
  };

  /**
   * Handle reply action
   */
  private handleReply = (): void => {
    const { onReply, comment } = this.props;
    console.log('Reply clicked for comment:', comment.id);
    onReply?.();
  };

  /**
   * Handle edit action
   */
  private handleEdit = (): void => {
    const { onEdit, comment } = this.props;
    console.log('Edit clicked for comment:', comment.id);
    onEdit?.();
  };

  /**
   * Handle delete action
   */
  private handleDelete = (): void => {
    const { onDelete, comment } = this.props;
    console.log('Delete clicked for comment:', comment.id);
    onDelete?.();
  };

  /**
   * Render error state
   */
  private renderError = (error: Error): ReactNode => {
    return (
      <div className={css`
        display: flex;
        align-items: center;
        justify-content: center;
        min-height: 80px;
        background: #fef2f2;
        border: 1px solid #fecaca;
        border-radius: 8px;
        padding: 16px;
      `}>
        <div className={css`
          text-align: center;
        `}>
          <h3 className={css`
            font-size: 14px;
            font-weight: bold;
            color: #dc2626;
            margin: 0 0 8px 0;
          `}>🚨 Comment Controls Error</h3>
          
          <p className={css`
            font-size: 12px;
            color: #7f1d1d;
            margin: 0 0 12px 0;
            line-height: 1.4;
          `}>
            {error.message}
          </p>
          
          <button
            onClick={() => window.location.reload()}
            className={css`
              padding: 4px 8px;
              background: #3b82f6;
              color: white;
              border: none;
              border-radius: 4px;
              font-size: 12px;
              font-weight: 500;
              cursor: pointer;
              transition: background-color 0.2s ease;
              
              &:hover {
                background: #2563eb;
              }
            `}
          >
            🔄 Reload
          </button>
        </div>
      </div>
    );
  };

  public override render(): ReactNode {
    const { isOwner = false, isLiked = false } = this.props;
    const { error } = this.state;

    if (error) {
      return this.renderError(error);
    }

    return (
      <div className={css`
        display: flex;
        gap: 8px;
        align-items: center;
        padding: 8px 0;
      `}>
        {/* Like Button */}
        <button
          onClick={this.handleLike}
          className={css`
            padding: 6px 12px;
            background: ${isLiked ? '#ef4444' : '#3b82f6'};
            color: white;
            border: none;
            border-radius: 4px;
            font-size: 12px;
            font-weight: 500;
            cursor: pointer;
            transition: background-color 0.2s ease;
            
            &:hover {
              background: ${isLiked ? '#dc2626' : '#2563eb'};
            }
          `}
        >
          {isLiked ? 'Unlike' : 'Like'}
        </button>

        {/* Reply Button */}
        <button
          onClick={this.handleReply}
          className={css`
            padding: 6px 12px;
            background: #6b7280;
            color: white;
            border: none;
            border-radius: 4px;
            font-size: 12px;
            font-weight: 500;
            cursor: pointer;
            transition: background-color 0.2s ease;
            
            &:hover {
              background: #4b5563;
            }
          `}
        >
          Reply
        </button>

        {/* Edit Button - Only for owners */}
        {isOwner && (
          <button
            onClick={this.handleEdit}
            className={css`
              padding: 6px 12px;
              background: #f59e0b;
              color: white;
              border: none;
              border-radius: 4px;
              font-size: 12px;
              font-weight: 500;
              cursor: pointer;
              transition: background-color 0.2s ease;
              
              &:hover {
                background: #d97706;
              }
            `}
          >
            Edit
          </button>
        )}

        {/* Delete Button - Only for owners */}
        {isOwner && (
          <button
            onClick={this.handleDelete}
            className={css`
              padding: 6px 12px;
              background: #ef4444;
              color: white;
              border: none;
              border-radius: 4px;
              font-size: 12px;
              font-weight: 500;
              cursor: pointer;
              transition: background-color 0.2s ease;
              
              &:hover {
                background: #dc2626;
              }
            `}
          >
            Delete
          </button>
        )}
      </div>
    );
  }
}

export default CommentControls;
