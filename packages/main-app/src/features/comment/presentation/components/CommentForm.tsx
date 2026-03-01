/** @jsx jsx */
/** @jsxFrag */
import { PureComponent, ReactNode, createRef } from 'react';
import { css } from '@emotion/css';

// Mock types
interface ResId {
  id: string;
}

interface MockCommentCardContainerProps {
  children: ReactNode;
}

const MockCommentCardContainer: React.FC<MockCommentCardContainerProps> = ({ children }) => (
  <div className={css`
    background: white;
    border: 1px solid #e5e7eb;
    border-radius: 8px;
    padding: 16px;
    margin-bottom: 16px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  `}>
    {children}
  </div>
);

interface MockCommentContentProps {
  children: ReactNode;
}

const MockCommentContent: React.FC<MockCommentContentProps> = ({ children }) => (
  <div className={css`
    margin-bottom: 12px;
  `}>
    {children}
  </div>
);

interface MockCommentControlsProps {
  children: ReactNode;
}

const MockCommentControls: React.FC<MockCommentControlsProps> = ({ children }) => (
  <div className={css`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
  `}>
    {children}
  </div>
);

interface ICommentFormProps {
  postId: ResId;
}

interface ICommentFormState {
  commentText: string;
  error?: Error | null;
}

/**
 * CommentForm Class Component
 * 
 * Enterprise comment form component with emoji support and validation.
 */
class CommentForm extends PureComponent<ICommentFormProps, ICommentFormState> {
  private inputRef = createRef<HTMLInputElement>();

  constructor(props: ICommentFormProps) {
    super(props);
    
    this.state = {
      commentText: '',
      error: null
    };
  }

  public override componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
    console.error('CommentForm caught an error:', error, errorInfo);
    this.setState({ error });
  }

  /**
   * Handle emoji input change
   */
  private handleEmojiInput = (value: string): void => {
    console.log('Input:', value);
    this.setState({ commentText: value });
  };

  /**
   * Handle form submission
   */
  private handleSubmit = (): void => {
    const { postId } = this.props;
    const { commentText } = this.state;
    
    console.log('Submit comment for post:', postId, commentText);
    
    // Clear input after submission
    this.setState({ commentText: '' });
  };

  /**
   * Handle key press events
   */
  private handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>): void => {
    if (e.key === 'Enter') {
      this.handleSubmit();
    }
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
        min-height: 120px;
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
          `}>🚨 Comment Form Error</h3>
          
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
    const { postId } = this.props;
    const { commentText, error } = this.state;

    if (error) {
      return this.renderError(error);
    }

    return (
      <MockCommentCardContainer>
        <MockCommentContent>
          <input
            ref={this.inputRef}
            type="text"
            value={commentText}
            onChange={(e) => this.handleEmojiInput(e.target.value)}
            onKeyPress={this.handleKeyPress}
            placeholder="type a comment"
            className={css`
              width: 100%;
              padding: 8px 12px;
              border: 1px solid #d1d5db;
              border-radius: 6px;
              font-size: 14px;
              line-height: 1.5;
              transition: border-color 0.2s ease, box-shadow 0.2s ease;
              
              &:focus {
                outline: none;
                border-color: #3b82f6;
                box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
              }
              
              &:hover {
                border-color: #9ca3af;
              }
              
              &::placeholder {
                color: #9ca3af;
              }
            `}
          />
        </MockCommentContent>
        
        <MockCommentControls>
          <button
            onClick={this.handleSubmit}
            disabled={!commentText.trim()}
            className={css`
              padding: 8px 16px;
              background: ${commentText.trim() ? '#3b82f6' : '#9ca3af'};
              color: white;
              border: none;
              border-radius: 6px;
              font-size: 14px;
              font-weight: 500;
              cursor: ${commentText.trim() ? 'pointer' : 'not-allowed'};
              transition: background-color 0.2s ease;
              
              &:hover {
                background: ${commentText.trim() ? '#2563eb' : '#9ca3af'};
              }
            `}
          >
            Submit
          </button>
        </MockCommentControls>
      </MockCommentCardContainer>
    );
  }
}

export default CommentForm;
