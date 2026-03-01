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

interface MockCommentControlsProps {
  comment: CommentResponse;
  isOwner: boolean;
  onLike: () => void;
  onReply: () => void;
}

const MockCommentControls: React.FC<MockCommentControlsProps> = ({ 
  comment, 
  isOwner, 
  onLike, 
  onReply 
}) => (
  <div className={css`
    display: flex;
    gap: 8px;
    margin-top: 8px;
  `}>
    <button
      onClick={onLike}
      className={css`
        padding: 4px 8px;
        background: #3b82f6;
        color: white;
        border: none;
        border-radius: 4px;
        font-size: 12px;
        cursor: pointer;
        
        &:hover {
          background: #2563eb;
        }
      `}
    >
      Like
    </button>
    
    <button
      onClick={onReply}
      className={css`
        padding: 4px 8px;
        background: #6b7280;
        color: white;
        border: none;
        border-radius: 4px;
        font-size: 12px;
        cursor: pointer;
        
        &:hover {
          background: #4b5563;
        }
      `}
    >
      Reply
    </button>
    
    {isOwner && (
      <button
        onClick={() => console.log('Delete clicked')}
        className={css`
          padding: 4px 8px;
          background: #ef4444;
          color: white;
          border: none;
          border-radius: 4px;
          font-size: 12px;
          cursor: pointer;
          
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

interface ICommentProps {
    comment: CommentResponse;
}

interface ICommentState {
    error?: Error | null;
}

/**
 * Comment Class Component
 * 
 * Enterprise comment component with author information,
 * content display, and interactive controls.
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
  private handleLike = (): void => {
    console.log('Like clicked for comment:', this.props.comment.id);
  };

  /**
   * Handle reply action
   */
  private handleReply = (): void => {
    console.log('Reply clicked for comment:', this.props.comment.id);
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
        min-height: 100px;
        background: #fef2f2;
        border: 1px solid #fecaca;
        border-radius: 8px;
        padding: 20px;
      `}>
        <div className={css`
          text-align: center;
        `}>
          <h3 className={css`
            font-size: 16px;
            font-weight: bold;
            color: #dc2626;
            margin: 0 0 8px 0;
          `}>🚨 Comment Error</h3>
          
          <p className={css`
            font-size: 14px;
            color: #7f1d1d;
            margin: 0 0 12px 0;
            line-height: 1.4;
          `}>
            {error.message}
          </p>
          
          <button
            onClick={() => window.location.reload()}
            className={css`
              padding: 6px 12px;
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
    const { comment } = this.props;
    const { error } = this.state;

    if (error) {
      return this.renderError(error);
    }

    return (
      <div className={css`
        padding: 16px;
        background: white;
        border: 1px solid #e5e7eb;
        border-radius: 8px;
        margin-bottom: 12px;
        
        &:hover {
          border-color: #d1d5db;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
        }
      `}>
        {/* Author Information */}
        <div className={css`
          display: flex;
          align-items: center;
          margin-bottom: 12px;
        `}>
          <div className={css`
            width: 32px;
            height: 32px;
            background: #3b82f6;
            color: white;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: 600;
            font-size: 14px;
            margin-right: 12px;
          `}>
            {comment.authorName.charAt(0).toUpperCase()}
          </div>
          
          <div>
            <h4 className={css`
              font-size: 16px;
              font-weight: 600;
              color: #1f2937;
              margin: 0 0 4px 0;
            `}>
              {comment.authorName}
            </h4>
            
            <time className={css`
              font-size: 12px;
              color: #6b7280;
              margin: 0;
            `}>
              {new Date(comment.createdAt).toLocaleString()}
            </time>
          </div>
        </div>

        {/* Comment Content */}
        <div className={css`
          color: #374151;
          line-height: 1.6;
          margin-bottom: 12px;
          white-space: pre-wrap;
          word-wrap: break-word;
        `}>
          {comment.content}
        </div>

        {/* Comment Controls */}
        <MockCommentControls
          comment={comment}
          isOwner={false} // TODO: Determine ownership
          onLike={this.handleLike}
          onReply={this.handleReply}
        />
      </div>
    );
  }
}

export default Comment;
