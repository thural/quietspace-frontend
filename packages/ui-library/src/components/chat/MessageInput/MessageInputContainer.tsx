import React, { PureComponent, ReactNode } from 'react';
import { IMessageAttachment, IMessageInputProps, IMessageInputState } from './interfaces/IMessageInput';
import MessageInput from './MessageInput';

/**
 * Message Input Container Component
 * 
 * Container component that manages all business logic for message input,
 * including typing indicators, emoji picker, and message sending.
 * Follows enterprise PureComponent pattern with state management.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */
export class MessageInputContainer extends PureComponent<IMessageInputProps, IMessageInputState> {
    static displayName = 'MessageInputContainer';

    /**
     * Get initial state for component
     */
    state: IMessageInputState = {
        isMounted: false,
        message: '',
        attachments: [],
        isSending: false,
        isUploading: false,
        characterCount: 0,
        showEmojiPicker: false
    };

    /**
     * Component did mount
     */
    componentDidMount(): void {
        this.setState({ isMounted: true });
        this.initializeChatId();
    }

    /**
     * Component did update
     */
    componentDidUpdate(prevProps: IMessageInputProps): void {
        if (prevProps.value !== this.props.value) {
            this.handleValueChange();
        }
    }

    /**
     * Component will unmount
     */
    componentWillUnmount(): void {
        this.setState({ isMounted: false });
    }

    /**
     * Initialize chat ID from URL params
     */
    private initializeChatId = (): void => {
        // This would typically come from useParams in a real app
        // For now, we'll simulate it
        // Note: hasChatId property would need to be added to the interface if needed
    };

    /**
     * Handle value change
     */
    private handleValueChange = (): void => {
        const { onTextChange } = this.props;
        const { message } = this.state;

        if (onTextChange) {
            onTextChange(message);
        }
    };

    /**
     * Handle input change
     */
    private handleInputChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
        const newValue = event.target.value;
        const { maxLength } = this.props;

        if (maxLength && newValue.length > maxLength) {
            return;
        }

        this.setState({
            message: newValue,
            characterCount: newValue.length
        });

        this.handleValueChange();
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
        const { onEnter } = this.props;
        const { message } = this.state;

        if (onEnter && message && message.trim()) {
            onEnter();
        }
    };

    /**
     * Handle emoji select
     */
    private handleEmojiSelect = (emoji: string): void => {
        const { message } = this.state;
        const newValue = message + emoji;

        this.setState({
            message: newValue,
            characterCount: newValue.length,
            showEmojiPicker: false
        });

        this.handleValueChange();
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
     * Handle send message
     */
    private handleSend = async (): Promise<void> => {
        const { onSend } = this.props;
        const { message, attachments } = this.state;

        if (!message.trim() && attachments.length === 0) {
            return;
        }

        this.setState({ isSending: true });

        try {
            await onSend?.(message.trim(), attachments);
            this.setState({
                message: '',
                attachments: [],
                characterCount: 0,
                isSending: false
            });
        } catch (error) {
            this.setState({
                isSending: false
            });
            console.error('Message send failed:', error);
        }
    };

    /**
     * Main render method
     */
    render(): ReactNode {
        const {
            placeholder,
            disabled = false,
            showSendButton = true,
            showAttachButton = true,
            multiline = false,
            maxLength = 500,
            defaultValue = '',
            showCharacterCount = true
        } = this.props;

        const {
            message,
            attachments,
            isSending,
            isUploading,
            characterCount,
            showEmojiPicker
        } = this.state;

        return (
            <MessageInput
                value={message}
                attachments={attachments}
                isSending={isSending}
                isUploading={isUploading}
                characterCount={characterCount}
                showEmojiPicker={showEmojiPicker}
                onInputChange={this.handleInputChange}
                onKeyPress={this.handleKeyPress}
                onEnter={this.handleEnter}
                onEmojiSelect={this.handleEmojiSelect}
                onAttachmentClick={this.handleAttachmentClick}
                onSend={this.handleSend}
                placeholder={placeholder}
                disabled={disabled}
                showSendButton={showSendButton}
                showAttachButton={showAttachButton}
                multiline={multiline}
                maxLength={maxLength}
                defaultValue={defaultValue}
                showCharacterCount={showCharacterCount}
            />
        );
    }
}

export default MessageInputContainer;
