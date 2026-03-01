/** @jsx jsx */
/** @jsxFrag */
import * as React from 'react';
import { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';

// Mock types and components for now - in real implementation these would be the actual types
interface MessageResponse {
  id: string;
  text: string;
  senderId: string;
  createDate?: string;
  isSeen?: boolean;
}

interface MessageCardProps {
  message: string;
  sender: {
    name: string;
  };
  timestamp: string;
  isOwn: boolean;
  status: 'sent' | 'read';
  showDelete: boolean;
  onDelete: () => void;
  onClick: () => void;
}

const MockMessageCard = ({
  message,
  sender,
  timestamp,
  isOwn,
  status,
  showDelete,
  onDelete,
  onClick
}: MessageCardProps) => (
  <div className={css`
    background: ${isOwn ? '#3b82f6' : 'white'};
    color: ${isOwn ? 'white' : '#111827'};
    padding: 12px 16px;
    border-radius: 12px;
    margin-bottom: 8px;
    max-width: 70%;
    align-self: ${isOwn ? 'flex-end' : 'flex-start'};
    position: relative;
    cursor: pointer;
    
    &:hover {
      transform: translateY(-1px);
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    }
  `}>
    <div className={css`
      font-size: 14px;
      line-height: 1.4;
      margin-bottom: 4px;
    `}>
      {message}
    </div>

    <div className={css`
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 12px;
      color: ${isOwn ? 'rgba(255, 255, 255, 0.7)' : '#6b7280'};
    `}>
      <span>{sender.name}</span>
      <span>{timestamp}</span>
    </div>

    {showDelete && (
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
  onDelete?: (messageId: string) => void;
}

interface IMessageBoxState {
  isHovering: boolean;
}

/**
 * Message Box Class Component
 * 
 * MessageBox component that displays a message and provides options for deletion.
 */
export class MessageBox extends PureComponent<IMessageBoxProps, IMessageBoxState> {
  constructor(props: IMessageBoxProps) {
    super(props);

    this.state = {
      isHovering: false
    };
  }

  public override componentDidMount(): void {
    // Component initialization logic
  }

  public override componentWillUnmount(): void {
    // Component cleanup logic
  }

  private handleMouseOver = (): void => {
    this.setState({ isHovering: true });
  };

  private handleMouseOut = (): void => {
    this.setState({ isHovering: false });
  };

  private handleDeleteMessage = (): void => {
    const { message, onDelete } = this.props;

    if (onDelete) {
      onDelete(message.id);
    } else {
      console.log(`Delete message: ${message.id}`);
    }
  };

  private handleMessageClick = (): void => {
    const { message } = this.props;
    console.log(`Message clicked: ${message.id}`);
  };

  // Mock user data - in real implementation this would come from user context
  private getCurrentUser = () => ({
    id: 'current-user',
    username: 'Current User'
  });

  private getMessageSeenStatus = () => ({
    isSeen: this.props.message.isSeen || false
  });

  public override render(): ReactNode {
    const { message, style } = this.props;
    const { isHovering } = this.state;

    const user = this.getCurrentUser();
    const messageSeenStatus = this.getMessageSeenStatus();

    // Convert message data to MessageCard props
    const messageCardProps: MessageCardProps = {
      message: message.text,
      sender: user ? {
        name: user.username,
      } : {
        name: 'Unknown User',
      },
      timestamp: new Date(message.createDate || Date.now()).toLocaleString(),
      isOwn: message.senderId === user?.id,
      status: messageSeenStatus.isSeen ? 'read' : 'sent',
      showDelete: message.senderId === user?.id && isHovering,
      onDelete: this.handleDeleteMessage,
      onClick: this.handleMessageClick,
    };

    return (
      <div
        onMouseOver={this.handleMouseOver}
        onMouseOut={this.handleMouseOut}
        style={style}
        className={this.getContainerStyles()}
      >
        <MockMessageCard {...messageCardProps} />
      </div>
    );
  }

  // Style methods
  private getContainerStyles = (): string => css`
    // Container styles
  `;
}

/**
 * Memoized version of MessageBox component for performance optimization.
 */
export const MemoizedMessageBox = React.memo(MessageBox, (prevProps, nextProps) =>
  prevProps.message.id === nextProps.message.id &&
  prevProps.message.text === nextProps.message.text &&
  prevProps.message.isSeen === nextProps.message.isSeen
);

export default MessageBox;
