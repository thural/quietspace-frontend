/**
 * MessageInput Container Component
 * 
 * Enterprise container component that manages message input state and business logic.
 * Handles typing indicators, chat ID management, file attachments, and user interactions
 * while keeping the MessageInput component pure and focused on rendering.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import React, { PureComponent, ReactNode, createRef, RefObject } from 'react';
import { useParams } from 'react-router-dom';
import type { ThemeTokens } from '@quiet-space/core-theming';
import MessageInput, { IMessageInputProps } from './MessageInput';
import { IMessageAttachment } from './interfaces/IMessageInput';

/**
 * MessageInput Container Props Interface
 */
export interface IMessageInputContainerProps extends Omit<IMessageInputProps, 'mounted' | 'hasChatId' | 'isLoading' | 'isTyping' | 'typingEnabled' | 'showEmojiPickerVisible' | 'onInputRef' | 'onContainerChange' | 'onContainerInputChange' | 'onContainerKeyPress' | 'onContainerEmojiSelect'> {
  /** Theme object for token access (required for enterprise consistency) */
  theme: ThemeTokens;
  /** Typing start handler */
  onTypingStart?: () => void;
  /** Typing stop handler */
  onTypingStop?: () => void;
  /** Change handler */
  onChange?: (value: string) => void;
}

/**
 * MessageInput Container State Interface
 */
export interface IMessageInputContainerState {
  mounted: boolean;
  hasChatId: boolean;
  isLoading: boolean;
  isTyping: boolean;
  typingEnabled: boolean;
  showEmojiPickerVisible: boolean;
  message: string;
  attachments: IMessageAttachment[];
  characterCount: number;
  error: Error | null;
}

/**
 * MessageInput Container Component
 * 
 * Enterprise container component that manages all message input business logic
 * including typing indicators, chat ID management, and file attachments.
 */
export class MessageInputContainer extends PureComponent<IMessageInputContainerProps, IMessageInputContainerState> {

  private inputRef: RefObject<HTMLInputElement | null>;
  private chatId: string | undefined;

  static defaultProps: Partial<IMessageInputContainerProps> = {
    placeholder: 'Type a message...',
    disabled: false,
    showSendButton: true,
    showAttachButton: true,
    multiline: false,
    showEmojiPicker: false,
    showCharacterCount: false,
    isSending: false,
    isUploading: false,
    testId: 'message-input-container',
    className: '',
  };

  constructor(props: IMessageInputContainerProps) {
    super(props);

    this.inputRef = createRef<HTMLInputElement>();
    this.chatId = undefined;

    this.state = {
      mounted: false,
      hasChatId: false,
      isLoading: true,
      isTyping: false,
      typingEnabled: false,
      showEmojiPickerVisible: false,
      message: props.value || props.defaultValue || '',
      attachments: props.attachments || [],
      characterCount: (props.value || props.defaultValue || '').length,
      error: null
    };
  }

  /**
   * Component did mount lifecycle
   */
  override componentDidMount(): void {
    this.setState({ mounted: true });
    this.initializeChatId();
    this.setupTypingHandlers();
  }

  /**
   * Component did update lifecycle
   * @param {IMessageInputContainerProps} prevProps - Previous props
   */
  override componentDidUpdate(prevProps: IMessageInputContainerProps): void {
    const { value, attachments } = this.props;
    const { value: prevValue, attachments: prevAttachments } = prevProps;

    if (value !== prevValue && value !== this.state.message) {
      this.handleValueChange(value || '');
    }

    if (attachments !== prevAttachments) {
      this.setState({
        attachments: attachments || [],
        characterCount: (attachments || []).length
      });
    }
  }

  /**
   * Component will unmount lifecycle
   */
  override componentWillUnmount(): void {
    this.cleanupTypingHandlers();
  }

  /**
   * Initialize chat ID from URL params
   */
  private initializeChatId = (): void => {
    this.chatId = useParams().chatId;
    this.setState({
      hasChatId: !!this.chatId,
      isLoading: false
    });
  };

  /**
   * Setup typing handlers for enhanced functionality
   */
  private setupTypingHandlers = (): void => {
    if (this.chatId && this.props.onTypingStart && this.props.onTypingStop) {
      this.setState({ typingEnabled: true });
    }
  };

  /**
   * Cleanup typing handlers
   */
  private cleanupTypingHandlers = (): void => {
    if (this.state.isTyping && this.props.onTypingStop) {
      this.props.onTypingStop();
    }
  };

  /**
   * Handle value change
   */
  private handleValueChange = (value: string): void => {
    const { onChange, maxLength } = this.props;
    const { isTyping } = this.state;

    // Handle typing indicators
    if (value && !isTyping && this.props.onTypingStart) {
      this.props.onTypingStart();
      this.setState({ isTyping: true });
    } else if (!value && isTyping && this.props.onTypingStop) {
      this.props.onTypingStop();
      this.setState({ isTyping: false });
    }

    // Update character count
    const characterCount = maxLength ? Math.min(value.length, maxLength) : value.length;

    this.setState({
      message: value,
      characterCount
    });

    if (onChange) {
      onChange(value);
    }
  };

  /**
   * Handle input change
   */
  private handleInputChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
    const newValue = event.target.value;
    this.handleValueChange(newValue);

    if (this.props.onInputChange) {
      this.props.onInputChange(event);
    }
  };

  /**
   * Handle key press
   */
  private handleKeyPress = (event: React.KeyboardEvent<HTMLInputElement>): void => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      this.handleEnter();
    }

    if (this.props.onKeyPress) {
      this.props.onKeyPress(event);
    }
  };

  /**
   * Handle Enter key press
   */
  private handleEnter = (): void => {
    const { onEnter } = this.props;
    const { message } = this.state;

    if (onEnter && message.trim()) {
      onEnter();
      this.handleSend();
    }
  };

  /**
   * Handle emoji select
   */
  private handleEmojiSelect = (emoji: string): void => {
    const { message } = this.state;
    const newValue = message + emoji;
    this.handleValueChange(newValue);

    if (this.props.onEmojiSelect) {
      this.props.onEmojiSelect(emoji);
    }
  };

  /**
   * Handle send message
   */
  private handleSend = async (): Promise<void> => {
    const { onSend } = this.props;
    const { message, attachments } = this.state;

    if (!message.trim() || !onSend) return;

    try {
      await onSend(message.trim(), attachments);

      // Clear message after successful send
      this.setState({
        message: '',
        characterCount: 0,
        attachments: []
      });

      // Stop typing indicator after sending
      if (this.state.isTyping && this.props.onTypingStop) {
        this.props.onTypingStop();
        this.setState({ isTyping: false });
      }
    } catch (error) {
      this.setState({ error: error as Error });
    }
  };

  /**
   * Handle attachments change
   */
  private handleAttachmentsChange = (attachments: IMessageAttachment[]): void => {
    this.setState({ attachments });

    if (this.props.onAttachmentsChange) {
      this.props.onAttachmentsChange(attachments);
    }
  };

  /**
   * Toggle emoji picker
   */
  private toggleEmojiPicker = (): void => {
    this.setState(prevState => ({
      showEmojiPickerVisible: !prevState.showEmojiPickerVisible
    }));
  };

  /**
   * Focus input
   */
  public focus = (): void => {
    if (this.inputRef.current) {
      this.inputRef.current.focus();
    }
  };

  /**
   * Get current message
   */
  public getMessage = (): string => {
    return this.state.message;
  };

  /**
   * Set message
   */
  public setMessage = (message: string): void => {
    this.handleValueChange(message);
  };

  /**
   * Clear input
   */
  public clear = (): void => {
    this.handleValueChange('');
    this.handleAttachmentsChange([]);
  };

  /**
   * Render MessageInput container
   */
  override render(): ReactNode {
    const { theme, testId, className, onSend, onAttachmentsChange, onEmojiSelect, ...inputProps } = this.props;
    const { mounted, hasChatId, isLoading, isTyping, typingEnabled, showEmojiPickerVisible, message, attachments, characterCount, error } = this.state;

    if (!theme) {
      throw new Error('MessageInputContainer component requires a theme prop');
    }

    return (
      <MessageInput
        {...inputProps}
        theme={theme}
        testId={testId}
        className={className}
        mounted={mounted}
        hasChatId={hasChatId}
        isLoading={isLoading}
        isTyping={isTyping}
        typingEnabled={typingEnabled}
        showEmojiPickerVisible={showEmojiPickerVisible}
        value={message}
        attachments={attachments}
        characterCount={characterCount}
        onInputRef={(ref) => { this.inputRef.current = ref; }}
        onContainerChange={this.handleValueChange}
        onContainerInputChange={this.handleInputChange}
        onContainerKeyPress={this.handleKeyPress}
        onContainerEmojiSelect={this.handleEmojiSelect}
        onSend={this.handleSend}
        onAttachmentsChange={this.handleAttachmentsChange}
        onAttachmentClick={this.toggleEmojiPicker}
        onEmojiSelect={this.handleEmojiSelect}
      />
    );
  }
}

export default MessageInputContainer;
