/**
 * MessageInput Component - Pure UI Component
 * 
 * Pure message input component that renders UI without internal state management.
 * All business logic is handled by MessageInputContainer.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0 - Pure Component Pattern
 */

import React, { PureComponent, ReactNode, createRef, RefObject } from 'react';
import { cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { IMessageAttachment } from './interfaces/IMessageInput';

/**
 * MessageInput component props interface
 */
export interface IMessageInputProps {
  /** Input placeholder text */
  placeholder?: string;
  /** Whether input is disabled */
  disabled?: boolean;
  /** Whether to show send button */
  showSendButton?: boolean;
  /** Whether to show attachment button */
  showAttachButton?: boolean;
  /** Send message handler */
  onSend?: (message: string, attachments: IMessageAttachment[]) => Promise<void>;
  /** Attachments change handler */
  onAttachmentsChange?: (attachments: IMessageAttachment[]) => void;
  /** Focus handler */
  onFocus?: () => void;
  /** Blur handler */
  onBlur?: () => void;
  /** Text change handler */
  onTextChange?: (text: string) => void;
  /** Whether to use multiline input */
  multiline?: boolean;
  /** Maximum message length */
  maxLength?: number;
  /** Default message text */
  defaultValue?: string;
  /** Whether to show emoji picker */
  showEmojiPicker?: boolean;
  /** Whether to show character count */
  showCharacterCount?: boolean;
  /** Current input value */
  value?: string;
  /** Input change handler */
  onInputChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  /** Key press handler */
  onKeyPress?: (event: React.KeyboardEvent<HTMLInputElement>) => void;
  /** Enter key handler */
  onEnter?: () => void;
  /** Emoji select handler */
  onEmojiSelect?: (emoji: string) => void;
  /** Attachment click handler */
  onAttachmentClick?: () => void;
  /** Current attachments */
  attachments?: IMessageAttachment[];
  /** Sending state */
  isSending?: boolean;
  /** Upload state */
  isUploading?: boolean;
  /** Current character count */
  characterCount?: number;
  /** Theme tokens object - required for enterprise consistency */
  theme?: ThemeTokens;
  /** Test ID for testing */
  testId?: string;
  /** Additional CSS class name */
  className?: string;

  // Container-managed props
  /** Component mounted state from container */
  mounted?: boolean;
  /** Whether chat ID is available from container */
  hasChatId?: boolean;
  /** Loading state from container */
  isLoading?: boolean;
  /** Typing state from container */
  isTyping?: boolean;
  /** Typing enabled state from container */
  typingEnabled?: boolean;
  /** Emoji picker visibility from container */
  showEmojiPickerVisible?: boolean;
  /** Input ref handler */
  onInputRef?: (ref: HTMLInputElement | null) => void;
  /** Container change handler */
  onContainerChange?: (value: string) => void;
  /** Container input change handler */
  onContainerInputChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  /** Container key press handler */
  onContainerKeyPress?: (event: React.KeyboardEvent<HTMLInputElement>) => void;
  /** Container emoji select handler */
  onContainerEmojiSelect?: (emoji: string) => void;
}

/**
 * Pure MessageInput Component
 * 
 * Renders message input UI without internal state management.
 * All business logic is handled by MessageInputContainer.
 */
class MessageInput extends PureComponent<IMessageInputProps> {

  static defaultProps: Partial<IMessageInputProps> = {
    placeholder: 'Type a message...',
    disabled: false,
    showSendButton: true,
    showAttachButton: true,
    multiline: false,
    showEmojiPicker: false,
    showCharacterCount: false,
    isSending: false,
    isUploading: false,
    mounted: false,
    hasChatId: false,
    isLoading: false,
    isTyping: false,
    typingEnabled: false,
    showEmojiPickerVisible: false,
    testId: 'message-input',
    className: '',
  };

  /**
   * Render component
   */
  override render(): ReactNode {
    const {
      placeholder,
      disabled,
      showSendButton,
      showAttachButton,
      multiline,
      maxLength,
      showCharacterCount,
      value = '',
      attachments = [],
      isSending,
      isUploading,
      characterCount = 0,
      theme,
      testId,
      className,
      mounted = false,
      hasChatId,
      isLoading,
      isTyping,
      typingEnabled,
      showEmojiPickerVisible,
      onInputRef,
      onContainerChange,
      onContainerInputChange,
      onContainerKeyPress,
      onContainerEmojiSelect,
      onFocus,
      onBlur,
      onSend,
      onAttachmentsChange,
      onAttachmentClick,
      onEmojiSelect,
      showEmojiPicker,
      ...restProps
    } = this.props;

    if (!mounted || isLoading) {
      return (
        <div className={cx('message-input-loading', className)} data-testid={testId}>
          <div className="loading-placeholder">Loading...</div>
        </div>
      );
    }

    const canSend = value.trim().length > 0 && !isSending && !isUploading;
    const showCharacterCountDisplay = showCharacterCount && maxLength;
    const isTypingIndicator = typingEnabled && isTyping;

    return (
      <div className={cx('message-input-container', className)} data-testid={testId}>
        <div className="input-section">
          <div className="input-form">
            {/* Attachment Button */}
            {showAttachButton && (
              <button
                type="button"
                className="attachment-button"
                onClick={onAttachmentClick}
                disabled={disabled || isUploading}
                aria-label="Attach file"
              >
                📎
              </button>
            )}

            {/* Message Input */}
            <div className="input-wrapper">
              <input
                ref={onInputRef}
                type="text"
                className={cx('message-input-field', {
                  'multiline': multiline,
                  'typing': isTypingIndicator,
                  'disabled': disabled
                })}
                placeholder={placeholder}
                value={value}
                disabled={disabled || isSending}
                maxLength={maxLength}
                onChange={onContainerInputChange}
                onKeyPress={onContainerKeyPress}
                onFocus={onFocus}
                onBlur={onBlur}
                aria-label="Message input"
                {...restProps}
              />

              {/* Character Count */}
              {showCharacterCountDisplay && (
                <div className={cx('character-count', {
                  'warning': characterCount > maxLength * 0.9,
                  'error': characterCount >= maxLength
                })}>
                  {characterCount}/{maxLength}
                </div>
              )}

              {/* Typing Indicator */}
              {isTypingIndicator && (
                <div className="typing-indicator">
                  <span className="typing-text">Someone is typing...</span>
                </div>
              )}
            </div>

            {/* Emoji Picker Button */}
            {showEmojiPicker && (
              <button
                type="button"
                className="emoji-button"
                onClick={() => onContainerEmojiSelect?.('😀')}
                disabled={disabled}
                aria-label="Add emoji"
              >
                😊
              </button>
            )}

            {/* Send Button */}
            {showSendButton && (
              <button
                type="button"
                className={cx('send-button', {
                  'active': canSend,
                  'sending': isSending
                })}
                onClick={() => onSend?.(value, attachments)}
                disabled={!canSend}
                aria-label="Send message"
              >
                {isSending ? (
                  <span className="sending-spinner">⏳</span>
                ) : (
                  <span className="send-icon">➤</span>
                )}
              </button>
            )}
          </div>
        </div>

        {/* Attachments Preview */}
        {attachments.length > 0 && (
          <div className="attachments-preview">
            {attachments.map((attachment) => (
              <div key={attachment.id} className="attachment-item">
                <span className="attachment-name">{attachment.name}</span>
                <button
                  type="button"
                  className="remove-attachment"
                  onClick={() => {
                    const newAttachments = attachments.filter(a => a.id !== attachment.id);
                    onAttachmentsChange?.(newAttachments);
                  }}
                  aria-label={`Remove ${attachment.name}`}
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Upload Progress */}
        {isUploading && (
          <div className="upload-progress">
            <div className="progress-bar">
              <div className="progress-fill" />
            </div>
            <span className="upload-text">Uploading...</span>
          </div>
        )}
      </div>
    );
  }
}

export default MessageInput;
