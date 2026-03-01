/** @jsx jsx */
/** @jsxFrag */
import * as React from 'react';
import { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';

// Mock hooks for now - in real implementation these would be replaced with HOCs
const mockUseUnifiedChat = (userId: string) => ({
  getUserPresence: (id: string) => ({
    status: 'online',
    isTyping: false,
    typingInChat: 'current-chat'
  }),
  getTypingUsers: (chatId: string) => [],
  getOnlineUsers: (chatId: string, participantIds: string[]) => [
    { userId: 'user1' },
    { userId: 'user2' }
  ]
});

const mockUseTypingIndicator = (userId: string, chatId: string) => ({
  startTyping: () => {},
  stopTyping: () => {}
});

interface IPresenceIndicatorProps {
  userId: string;
  showStatus?: boolean;
  showTyping?: boolean;
  className?: string;
}

interface IPresenceIndicatorState {
  userPresence: any;
  isTyping: boolean;
}

/**
 * Presence Indicator Class Component
 * 
 * Component to display user presence status
 */
export class PresenceIndicator extends PureComponent<IPresenceIndicatorProps, IPresenceIndicatorState> {
  private chat: any = null;

  constructor(props: IPresenceIndicatorProps) {
    super(props);
    
    this.chat = mockUseUnifiedChat('current-user');
    
    this.state = {
      userPresence: this.chat.getUserPresence?.(props.userId),
      isTyping: false
    };
  }

  public override componentDidUpdate(prevProps: IPresenceIndicatorProps): void {
    if (prevProps.userId !== this.props.userId) {
      const userPresence = this.chat.getUserPresence?.(this.props.userId);
      const isTyping = userPresence?.isTyping && userPresence?.typingInChat;
      
      this.setState({
        userPresence,
        isTyping
      });
    }
  }

  private getStatusColor = (status: string): string => {
    switch (status) {
      case 'online': return '#10b981';
      case 'away': return '#f59e0b';
      case 'busy': return '#ef4444';
      case 'offline': return '#9ca3af';
      default: return '#9ca3af';
    }
  };

  private getStatusText = (status: string): string => {
    switch (status) {
      case 'online': return 'Online';
      case 'away': return 'Away';
      case 'busy': return 'Busy';
      case 'offline': return 'Offline';
      default: return 'Unknown';
    }
  };

  public override render(): ReactNode {
    const { showStatus = true, showTyping = true, className = '' } = this.props;
    const { userPresence, isTyping } = this.state;

    return (
      <div className={`${this.getContainerStyles()} ${className}`}>
        <div className={this.getIndicatorWrapperStyles()}>
          <div 
            className={this.getStatusIndicatorStyles()}
            style={{ backgroundColor: this.getStatusColor(userPresence?.status || 'offline') }}
          />
          {isTyping && showTyping && (
            <div className={this.getTypingIndicatorStyles()} />
          )}
        </div>
        
        {showStatus && (
          <span className={this.getStatusTextStyles()}>
            {this.getStatusText(userPresence?.status || 'offline')}
          </span>
        )}
      </div>
    );
  }

  // Style methods
  private getContainerStyles = (): string => css`
    display: flex;
    align-items: center;
    gap: 8px;
  `;

  private getIndicatorWrapperStyles = (): string => css`
    position: relative;
  `;

  private getStatusIndicatorStyles = (): string => css`
    width: 12px;
    height: 12px;
    border-radius: 50%;
  `;

  private getTypingIndicatorStyles = (): string => css`
    position: absolute;
    top: -4px;
    right: -4px;
    width: 8px;
    height: 8px;
    background: #3b82f6;
    border-radius: 50%;
    animation: pulse 1.5s ease-in-out infinite;
    
    @keyframes pulse {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.5; }
    }
  `;

  private getStatusTextStyles = (): string => css`
    font-size: 14px;
    color: #4b5563;
  `;
}

interface ITypingIndicatorProps {
  chatId: string;
  participantIds: string[];
  className?: string;
}

interface ITypingIndicatorState {
  typingUsers: string[];
}

/**
 * Typing Indicator Class Component
 * 
 * Component to display typing indicators for a chat
 */
export class TypingIndicator extends PureComponent<ITypingIndicatorProps, ITypingIndicatorState> {
  private chat: any = null;

  constructor(props: ITypingIndicatorProps) {
    super(props);
    
    this.chat = mockUseUnifiedChat('current-user');
    
    this.state = {
      typingUsers: []
    };
  }

  public override componentDidMount(): void {
    this.updateTypingUsers();
  }

  public override componentDidUpdate(prevProps: ITypingIndicatorProps): void {
    if (prevProps.chatId !== this.props.chatId || 
        prevProps.participantIds !== this.props.participantIds) {
      this.updateTypingUsers();
    }
  }

  private updateTypingUsers = (): void => {
    const { chatId, participantIds } = this.props;
    const typingUsers = this.chat.getTypingUsers?.(chatId) || [];
    
    // Filter out current user from typing list
    const otherTypingUsers = typingUsers.filter(userId => userId !== 'current-user');
    
    this.setState({ typingUsers: otherTypingUsers });
  };

  private getTypingText = (): string => {
    const { typingUsers } = this.state;
    
    if (typingUsers.length === 1) {
      return 'Someone is typing...';
    } else if (typingUsers.length === 2) {
      return 'Two people are typing...';
    } else {
      return 'Several people are typing...';
    }
  };

  public override render(): ReactNode {
    const { className = '' } = this.props;
    const { typingUsers } = this.state;

    if (typingUsers.length === 0) {
      return null;
    }

    return (
      <div className={`${this.getContainerStyles()} ${className}`}>
        <div className={this.getTypingUsersStyles()}>
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className={this.getTypingDotStyles()}
              style={{ animationDelay: `${i * 0.1}s` }}
            />
          ))}
        </div>
        <span className={this.getTypingTextStyles()}>{this.getTypingText()}</span>
      </div>
    );
  }

  // Style methods
  private getContainerStyles = (): string => css`
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 14px;
    color: #6b7280;
    font-style: italic;
  `;

  private getTypingUsersStyles = (): string => css`
    display: flex;
    gap: 4px;
  `;

  private getTypingDotStyles = (): string => css`
    width: 4px;
    height: 4px;
    background: #9ca3af;
    border-radius: 50%;
    animation: bounce 1.4s ease-in-out infinite;
    
    @keyframes bounce {
      0%, 80%, 100% { transform: scale(0); }
      40% { transform: scale(1); }
    }
  `;

  private getTypingTextStyles = (): string => css`
    font-size: 14px;
  `;
}

interface IChatPresenceBarProps {
  chatId: string;
  participantIds: string[];
  className?: string;
}

interface IChatPresenceBarState {
  onlineUsers: any[];
  typingUsers: string[];
}

/**
 * Chat Presence Bar Class Component
 * 
 * Component to display presence information for all chat participants
 */
export class ChatPresenceBar extends PureComponent<IChatPresenceBarProps, IChatPresenceBarState> {
  private chat: any = null;

  constructor(props: IChatPresenceBarProps) {
    super(props);
    
    this.chat = mockUseUnifiedChat('current-user');
    
    this.state = {
      onlineUsers: [],
      typingUsers: []
    };
  }

  public override componentDidMount(): void {
    this.updatePresenceData();
  }

  public override componentDidUpdate(prevProps: IChatPresenceBarProps): void {
    if (prevProps.chatId !== this.props.chatId || 
        prevProps.participantIds !== this.props.participantIds) {
      this.updatePresenceData();
    }
  }

  private updatePresenceData = (): void => {
    const { chatId, participantIds } = this.props;
    const onlineUsers = this.chat.getOnlineUsers?.(chatId, participantIds) || [];
    const typingUsers = this.chat.getTypingUsers?.(chatId) || [];
    
    this.setState({
      onlineUsers,
      typingUsers
    });
  };

  public override render(): ReactNode {
    const { className = '' } = this.props;
    const { onlineUsers, typingUsers } = this.state;

    return (
      <div className={`${this.getContainerStyles()} ${className}`}>
        <div className={this.getHeaderStyles()}>
          <div className={this.getOnlineCountStyles()}>
            {onlineUsers.length} of {this.props.participantIds.length} online
          </div>
          
          <div className={this.getAvatarsStyles()}>
            <div className={this.getAvatarListStyles()}>
              {onlineUsers.slice(0, 5).map((user, index) => (
                <div
                  key={user.userId}
                  className={this.getAvatarStyles()}
                  title={user.userId}
                >
                  {user.userId.charAt(0).toUpperCase()}
                </div>
              ))}
            </div>
            {onlineUsers.length > 5 && (
              <div className={this.getMoreAvatarStyles()}>
                +{onlineUsers.length - 5}
              </div>
            )}
          </div>
        </div>
        
        {typingUsers.length > 0 && (
          <div className={this.getTypingSectionStyles()}>
            <TypingIndicator 
              chatId={this.props.chatId} 
              participantIds={this.props.participantIds}
              className={this.getTypingIndicatorClassStyles()}
            />
          </div>
        )}
      </div>
    );
  }

  // Style methods
  private getContainerStyles = (): string => css`
    border-top: 1px solid #e5e7eb;
    padding: 8px 16px;
    background: #f9fafb;
  `;

  private getHeaderStyles = (): string => css`
    display: flex;
    align-items: center;
    justify-content: space-between;
  `;

  private getOnlineCountStyles = (): string => css`
    font-size: 14px;
    color: #4b5563;
  `;

  private getAvatarsStyles = (): string => css`
    display: flex;
    align-items: center;
    gap: 16px;
  `;

  private getAvatarListStyles = (): string => css`
    display: flex;
    gap: -8px;
  `;

  private getAvatarStyles = (): string => css`
    width: 24px;
    height: 24px;
    background: #3b82f6;
    border: 2px solid white;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-size: 10px;
    font-weight: 500;
  `;

  private getMoreAvatarStyles = (): string => css`
    width: 24px;
    height: 24px;
    background: #9ca3af;
    border: 2px solid white;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-size: 10px;
    font-weight: 500;
  `;

  private getTypingSectionStyles = (): string => css`
    margin-top: 8px;
  `;

  private getTypingIndicatorClassStyles = (): string => css`
    font-size: 12px;
  `;
}

interface IMessageInputProps {
  chatId: string;
  onSendMessage: (message: string) => void;
  className?: string;
}

interface IMessageInputState {
  message: string;
}

/**
 * Message Input with Typing Class Component
 * 
 * Message input with typing indicator integration
 */
export class MessageInputWithTyping extends PureComponent<IMessageInputProps, IMessageInputState> {
  private chat: any = null;
  private typingIndicator: any = null;

  constructor(props: IMessageInputProps) {
    super(props);
    
    this.chat = mockUseUnifiedChat('current-user');
    this.typingIndicator = mockUseTypingIndicator('current-user', props.chatId);
    
    this.state = {
      message: ''
    };
  }

  private handleInputChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    const value = e.target.value;
    this.setState({ message: value });
        
    if (value.trim()) {
      this.typingIndicator.startTyping();
    } else {
      this.typingIndicator.stopTyping();
    }
  };

  private handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>): void => {
    if (e.key === 'Enter' && this.state.message.trim()) {
      this.props.onSendMessage(this.state.message.trim());
      this.setState({ message: '' });
      this.typingIndicator.stopTyping();
    }
  };

  private handleBlur = (): void => {
    this.typingIndicator.stopTyping();
  };

  private handleSendClick = (): void => {
    if (this.state.message.trim()) {
      this.props.onSendMessage(this.state.message.trim());
      this.setState({ message: '' });
      this.typingIndicator.stopTyping();
    }
  };

  public override render(): ReactNode {
    const { className = '' } = this.props;
    const { message } = this.state;

    return (
      <div className={`${this.getContainerStyles()} ${className}`}>
        <div className={this.getInputContainerStyles()}>
          <input
            type="text"
            value={message}
            onChange={this.handleInputChange}
            onKeyPress={this.handleKeyPress}
            onBlur={this.handleBlur}
            placeholder="Type a message..."
            className={this.getInputStyles()}
          />
          <button
            onClick={this.handleSendClick}
            disabled={!message.trim()}
            className={this.getButtonStyles()}
          >
            Send
          </button>
        </div>
      </div>
    );
  }

  // Style methods
  private getContainerStyles = (): string => css`
    border-top: 1px solid #e5e7eb;
    padding: 12px 16px;
    background: white;
  `;

  private getInputContainerStyles = (): string => css`
    display: flex;
    gap: 8px;
  `;

  private getInputStyles = (): string => css`
    flex: 1;
    padding: 8px 12px;
    border: 1px solid #d1d5db;
    border-radius: 8px;
    font-size: 14px;
    
    &:focus {
      outline: none;
      border-color: #3b82f6;
      box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.1);
    }
  `;

  private getButtonStyles = (): string => css`
    padding: 8px 16px;
    background: #3b82f6;
    color: white;
    border: none;
    border-radius: 8px;
    font-size: 14px;
    font-weight: 500;
    cursor: pointer;
    
    &:hover {
      background: #2563eb;
    }
    
    &:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
  `;
}

interface IUserListProps {
  participantIds: string[];
  currentChatId?: string;
  className?: string;
}

interface IUserListState {
  participants: any[];
}

/**
 * User List with Presence Class Component
 * 
 * User list with presence indicators
 */
export class UserListWithPresence extends PureComponent<IUserListProps, IUserListState> {
  private chat: any = null;

  constructor(props: IUserListProps) {
    super(props);
    
    this.chat = mockUseUnifiedChat('current-user');
    
    this.state = {
      participants: []
    };
  }

  public override componentDidMount(): void {
    this.updateParticipants();
  }

  public override componentDidUpdate(prevProps: IUserListProps): void {
    if (prevProps.participantIds !== this.props.participantIds) {
      this.updateParticipants();
    }
  }

  private updateParticipants = (): void => {
    const { participantIds } = this.props;
    const participants = participantIds.map(userId => {
      const userPresence = this.chat.getUserPresence?.(userId);
      const isTyping = userPresence?.isTyping && userPresence?.typingInChat === this.props.currentChatId;
      
      return {
        userId,
        userPresence,
        isTyping
      };
    });
    
    this.setState({ participants });
  };

  public override render(): ReactNode {
    const { className = '' } = this.props;
    const { participants } = this.state;

    return (
      <div className={`${this.getContainerStyles()} ${className}`}>
        <div className={this.getHeaderStyles()}>
          <h3 className={this.getTitleStyles()}>Participants</h3>
        </div>
        
        <div className={this.getParticipantsListStyles()}>
          {participants.map((participant) => (
            <div key={participant.userId} className={this.getParticipantStyles()}>
              <div className={this.getParticipantInfoStyles()}>
                <div className={this.getAvatarStyles()}>
                  {participant.userId.charAt(0).toUpperCase()}
                </div>
                <div>
                  <div className={this.getUserNameStyles()}>
                    {participant.userId}
                  </div>
                  {participant.isTyping && (
                    <div className={this.getTypingStyles()}>
                      typing...
                    </div>
                  )}
                </div>
              </div>
              
              <PresenceIndicator 
                userId={participant.userId} 
                showStatus={true}
                showTyping={false}
              />
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Style methods
  private getContainerStyles = (): string => css`
    border: 1px solid #e5e7eb;
    border-radius: 8px;
    overflow: hidden;
  `;

  private getHeaderStyles = (): string => css`
    padding: 16px;
    border-bottom: 1px solid #e5e7eb;
    background: #f9fafb;
  `;

  private getTitleStyles = (): string => css`
    margin: 0;
    font-size: 14px;
    font-weight: 500;
    color: #111827;
  `;

  private getParticipantsListStyles = (): string => css`
    max-height: 400px;
    overflow-y: auto;
  `;

  private getParticipantStyles = (): string => css`
    padding: 12px 16px;
    border-bottom: 1px solid #f3f4f6;
    display: flex;
    align-items: center;
    justify-content: space-between;
    
    &:hover {
      background: #f9fafb;
    }
  `;

  private getParticipantInfoStyles = (): string => css`
    display: flex;
    align-items: center;
    gap: 12px;
    flex: 1;
  `;

  private getAvatarStyles = (): string => css`
    width: 32px;
    height: 32px;
    background: #3b82f6;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-size: 12px;
    font-weight: 500;
  `;

  private getUserNameStyles = (): string => css`
    font-size: 14px;
    font-weight: 500;
    color: #111827;
  `;

  private getTypingStyles = (): string => css`
    font-size: 12px;
    color: #3b82f6;
    font-style: italic;
  `;
}

export default {
  PresenceIndicator,
  TypingIndicator,
  ChatPresenceBar,
  MessageInputWithTyping,
  UserListWithPresence
};
