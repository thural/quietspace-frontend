import React from 'react';
import { useParams } from "react-router-dom";
import { BaseClassComponent } from "@/shared/components/base/BaseClassComponent";
import { InputSection, InputForm } from "../../styles/MessageInputStyles";
import { IMessageInputProps, IMessageInputState } from './interfaces/IMessageInput';

/**
 * MessageInput Component - Class-based implementation
 * 
 * Message input component for sending messages with emoji support.
 * Uses enhanced version with real-time typing indicators when chatId is available.
 * Extends BaseClassComponent for consistent architecture and error handling.
 */
class MessageInput extends BaseClassComponent<IMessageInputProps, IMessageInputState> {
    private messageInputRef: React.RefObject<HTMLInputElement> | null = null;
    private chatId: string | undefined;

    constructor(props: IMessageInputProps) {
        super(props);
        this.messageInputRef = React.createRef<HTMLInputElement>();
        this.chatId = undefined;
    }

    override componentDidMount(): void {
        this.setState({ isMounted: true });
        this.initializeChatId();
        this.setupTypingHandlers();
    }

    override componentDidUpdate(prevProps: IMessageInputProps): void {
        if (prevProps.value !== this.props.value) {
            this.handleValueChange();
        }
    }

    override componentWillUnmount(): void {
        this.setState({ isMounted: false });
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
    private handleValueChange = (): void => {
        const { value, onChange } = this.props;
        const { isTyping } = this.state;

        if (value && !isTyping && this.props.onTypingStart) {
            this.props.onTypingStart();
            this.setState({ isTyping: true });
        } else if (!value && isTyping && this.props.onTypingStop) {
            this.props.onTypingStop();
            this.setState({ isTyping: false });
        }

        if (onChange) {
            onChange(value);
        }
    };

    /**
     * Handle input change
     */
    private handleInputChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
        const newValue = event.target.value;

        if (this.props.onChange) {
            this.props.onChange(newValue);
        }

        // Handle typing indicators
        if (newValue && !this.state.isTyping && this.props.onTypingStart) {
            this.props.onTypingStart();
            this.setState({ isTyping: true });
        } else if (!newValue && this.state.isTyping && this.props.onTypingStop) {
            this.props.onTypingStop();
            this.setState({ isTyping: false });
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
    };

    /**
     * Handle Enter key press
     */
    private handleEnter = (): void => {
        const { onEnter, value } = this.props;

        if (onEnter && value.trim()) {
            onEnter();

            // Stop typing indicator after sending
            if (this.state.isTyping && this.props.onTypingStop) {
                this.props.onTypingStop();
                this.setState({ isTyping: false });
            }
        }
    };

    /**
     * Handle emoji select
     */
    private handleEmojiSelect = (emoji: string): void => {
        const { value, onChange } = this.props;
        const newValue = value + emoji;

        if (onChange) {
            onChange(newValue);
        }
    };

    /**
     * Handle attachment click
     */
    private handleAttachmentClick = (): void => {
        const { onAttachmentClick } = this.props;

        if (onAttachmentClick) {
            onAttachmentClick();
        }
    };

    /**
     * Render loading state
     */
    private renderLoadingState = (): React.ReactNode => {
        return (
            <InputSection className="message-input loading">
                <div className="skeleton-input" />
                <div className="skeleton-button" />
            </InputSection>
        );
    };

    /**
     * Render error state
     */
    private renderErrorState = (): React.ReactNode => {
        const { error } = this.state;
        return (
            <InputSection className="message-input error">
                <div className="error-message">
                    Error: {error?.message}
                </div>
            </InputSection>
        );
    };

    /**
     * Render enhanced input with typing indicators
     */
    private renderEnhancedInput = (): React.ReactNode => {
        const { value, placeholder, enabled = true, showEmojiPicker = true, showAttachButton = true } = this.props;
        const { isTyping, characterCount } = this.state;

        return (
            <InputSection className={`message-input enhanced ${isTyping ? 'typing' : ''}`}>
                <InputForm>
                    {/* Attachment Button */}
                    {showAttachButton && (
                        <button
                            className="attachment-button"
                            onClick={this.handleAttachmentClick}
                            disabled={!enabled}
                            aria-label="Attach file"
                        >
                            📎
                        </button>
                    )}

                    {/* Main Input */}
                    <div className="input-container">
                        <input
                            ref={this.messageInputRef}
                            type="text"
                            value={value}
                            onChange={this.handleInputChange}
                            onKeyPress={this.handleKeyPress}
                            placeholder={placeholder}
                            disabled={!enabled}
                            className="message-input-field"
                            maxLength={this.props.maxLength}
                            data-testid="message-input"
                        />

                        {/* Character Count */}
                        {this.props.showCharacterCount && (
                            <span className="character-count">
                                {characterCount}/{this.props.maxLength || 500}
                            </span>
                        )}
                    </div>

                    {/* Emoji Picker */}
                    {showEmojiPicker && (
                        <button
                            className="emoji-button"
                            onClick={() => this.setState({ showEmojiPicker: !this.state.showEmojiPicker })}
                            disabled={!enabled}
                            aria-label="Add emoji"
                        >
                            😊
                        </button>
                    )}

                    {/* Send Button */}
                    <button
                        className="send-button"
                        onClick={this.handleEnter}
                        disabled={!enabled || !value.trim()}
                        aria-label="Send message"
                    >
                        ➤
                    </button>
                </InputForm>

                {/* Typing Indicator */}
                {isTyping && (
                    <div className="typing-indicator">
                        <span className="typing-text">Typing...</span>
                        <div className="typing-dots">
                            <span></span>
                            <span></span>
                            <span></span>
                        </div>
                    </div>
                )}

                {/* Emoji Picker Dropdown */}
                {this.state.showEmojiPicker && (
                    <div className="emoji-picker-dropdown">
                        <div className="emoji-grid">
                            {['😀', '😂', '😍', '🤔', '😎', '👍', '❤️', '🎉', '🔥', '✨'].map(emoji => (
                                <button
                                    key={emoji}
                                    className="emoji-button"
                                    onClick={() => this.handleEmojiSelect(emoji)}
                                >
                                    {emoji}
                                </button>
                            ))}
                        </div>
                    </div>
                )}
            </InputSection>
        );
    };

    /**
     * Render basic input (fallback)
     */
    private renderBasicInput = (): React.ReactNode => {
        const { value, placeholder, enabled = true } = this.props;

        return (
            <InputSection className="message-input basic">
                <InputForm>
                    <div className="input-container">
                        <input
                            ref={this.messageInputRef}
                            type="text"
                            value={value}
                            onChange={this.handleInputChange}
                            onKeyPress={this.handleKeyPress}
                            placeholder={placeholder}
                            disabled={!enabled}
                            className="message-input-field"
                            data-testid="message-input"
                        />
                    </div>

                    <button
                        className="send-button"
                        onClick={this.handleEnter}
                        disabled={!enabled || !value.trim()}
                        aria-label="Send message"
                    >
                        Send
                    </button>
                </InputForm>
            </InputSection>
        );
    };

    /**
     * Main render method
     */
    override render(): React.ReactNode {
        const { testId, className = '' } = this.props;
        const { hasError, error, isLoading, hasChatId } = this.state;

        // Handle error state
        if (hasError && error) {
            return this.renderErrorState();
        }

        // Handle loading state
        if (isLoading) {
            return this.renderLoadingState();
        }

        // Choose between enhanced and basic input
        const inputElement = hasChatId ? this.renderEnhancedInput() : this.renderBasicInput();

        return (
            <div
                className={`message-input-wrapper ${className}`}
                data-testid={testId}
                data-enhanced={hasChatId}
            >
                {inputElement}
            </div>
        );
    }
}

export default MessageInput;