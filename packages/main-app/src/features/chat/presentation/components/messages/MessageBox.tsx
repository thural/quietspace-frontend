/** @jsx jsx */
/** @jsxFrag */
import { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';

// Mock types
interface MessageResponse {
  id: string;
  content: string;
  sender: string;
  timestamp: Date;
  seen: boolean;
}

interface ResId {
  id: string;
}

interface MockMessageCardProps {
  message: MessageResponse;
  user: any;
  messageSeenStatus: boolean;
  onDelete?: () => void;
  isHovering: boolean;
}

const MockMessageCard: React.FC<MockMessageCardProps> = ({ 
  message, 
  user, 
  messageSeenStatus, 
  onDelete, 
  isHovering 
}) => (
  <div className={css`
    padding: 12px;
    background: white;
    border: 1px solid #e5e7eb;
    border-radius: 8px;
    margin-bottom: 8px;
    position: relative;
    
    ${isHovering && css`
      border-color: #3b82f6;
      box-shadow: 0 2px 4px rgba(59, 130, 246, 0.1);
    `}
  `}>
    <div className={css`
      font-weight: 600;
      color: #374151;
      margin-bottom: 4px;
    `}>{message.sender}</div>
    
    <div className={css`
      color: #6b7280;
      font-size: 12px;
      margin-bottom: 8px;
    `}>{message.timestamp.toLocaleTimeString()}</div>
    
    <div className={css`
      color: #1f2937;
      line-height: 1.5;
    `}>{message.content}</div>
    
    <div className={css`
      position: absolute;
      top: 8px;
      right: 8px;
      font-size: 10px;
      color: ${messageSeenStatus ? '#10b981' : '#6b7280'};
    `}>
      {messageSeenStatus ? '✓✓' : '✓'}
    </div>
    
    {isHovering && onDelete && (
      <button
        onClick={onDelete}
        className={css`
          position: absolute;
          top: 8px;
          right: 8px;
          background: #ef4444;
          color: white;
          border: none;
          border-radius: 4px;
          padding: 4px 8px;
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

interface IMessageBoxProps {
  message: MessageResponse;
  style?: React.CSSProperties;
  onDelete?: (messageId: ResId) => void;
}

interface IMessageBoxState {
  user: any;
  messageSeenStatus: boolean;
  isHovering: boolean;
  error?: Error | null;
}

/**
 * MessageBox Class Component
 * 
 * Enterprise message box component with hover states,
 * deletion functionality, and message status display.
 */
class MessageBox extends PureComponent<IMessageBoxProps, IMessageBoxState> {
  constructor(props: IMessageBoxProps) {
    super(props);
    
    this.state = {
      user: { name: props.message.sender, id: 'user1' },
      messageSeenStatus: props.message.seen,
      isHovering: false,
      error: null
    };
  }

  public override componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
    console.error('MessageBox caught an error:', error, errorInfo);
    this.setState({ error });
  }

  /**
   * Handle mouse over event
   */
  private handleMouseOver = (): void => {
    this.setState({ isHovering: true });
  };

  /**
   * Handle mouse out event
   */
  private handleMouseOut = (): void => {
    this.setState({ isHovering: false });
  };

  /**
   * Handle message deletion
   */
  private handleDeleteMessage = (): void => {
    const { message, onDelete } = this.props;
    
    if (onDelete) {
      onDelete({ id: message.id });
    } else {
      // Default delete behavior
      console.log('Deleting message:', message.id);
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
          `}>🚨 Message Error</h3>
          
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
    const { message, style } = this.props;
    const { user, messageSeenStatus, isHovering, error } = this.state;

    if (error) {
      return this.renderError(error);
    }

    return (
      <div
        style={style}
        className={css`
          position: relative;
          transition: all 0.2s ease;
        `}
        onMouseOver={this.handleMouseOver}
        onMouseOut={this.handleMouseOut}
      >
        <MockMessageCard
          message={message}
          user={user}
          messageSeenStatus={messageSeenStatus}
          onDelete={isHovering ? this.handleDeleteMessage : undefined}
          isHovering={isHovering}
        />
      </div>
    );
  }
}

export default MessageBox;
