/** @jsx jsx */
/** @jsxFrag */
import * as React from 'react';
import { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';
import {
  PresenceIndicator as UIPresenceIndicator,
  TypingIndicator as UITypingIndicator,
  ChatPresenceBar as UIChatPresenceBar,
  MessageInputWithTyping as UIMessageInputWithTyping,
  UserListWithPresence as UIUserListWithPresence
} from '@quiet-space/ui-library';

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
  startTyping: () => { },
  stopTyping: () => { }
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
 * Component to display user presence status - now using UI library component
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

  public override render(): ReactNode {
    const { showStatus = true, showTyping = true, className = '' } = this.props;
    const { userPresence, isTyping } = this.state;

    return (
      <UIPresenceIndicator
        userId={this.props.userId}
        status={userPresence?.status || 'offline'}
        showStatus={showStatus}
        showTyping={showTyping}
        isTyping={isTyping}
        className={className}
      />
    );
  }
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
 * Component to display typing indicators for a chat - now using UI library component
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

  public override render(): ReactNode {
    const { className = '' } = this.props;
    const { typingUsers } = this.state;

    return (
      <UITypingIndicator
        typingUsers={typingUsers}
        className={className}
      />
    );
  }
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
 * Component to display presence information for all chat participants - now using UI library component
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
      <UIChatPresenceBar
        chatId={this.props.chatId}
        participantIds={this.props.participantIds}
        onlineUsers={onlineUsers}
        typingUsers={typingUsers}
        className={className}
      />
    );
  }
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
 * Message input with typing indicator integration - now using UI library component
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

    return (
      <UIMessageInputWithTyping
        chatId={this.props.chatId}
        onSendMessage={this.props.onSendMessage}
        className={className}
      />
    );
  }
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
 * User list with presence indicators - now using UI library component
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
        status: userPresence?.status || 'offline',
        isTyping
      };
    });

    this.setState({ participants });
  };

  public override render(): ReactNode {
    const { className = '' } = this.props;
    const { participants } = this.state;

    return (
      <UIUserListWithPresence
        participantIds={this.props.participantIds}
        currentChatId={this.props.currentChatId}
        participants={participants}
        className={className}
      />
    );
  }
}

export default {
  PresenceIndicator,
  TypingIndicator,
  ChatPresenceBar,
  MessageInputWithTyping,
  UserListWithPresence
};
