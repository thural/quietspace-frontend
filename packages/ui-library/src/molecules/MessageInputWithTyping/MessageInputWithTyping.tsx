/** @jsx jsx */
/** @jsxFrag */
import { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';
import Container from '../../atoms/Container';
import Text from '../../atoms/Text';
import Button from '../../atoms/Button';

export interface IMessageInputWithTypingProps {
  /** Chat ID for typing integration */
  chatId: string;
  /** Callback when message is sent */
  onSendMessage: (message: string) => void;
  /** Placeholder text for input */
  placeholder?: string;
  /** Send button text */
  sendButtonText?: string;
  /** Additional CSS class name */
  className?: string;
}

/**
 * Message Input with Typing Molecule Component
 * 
 * Message input with send button and typing indicator integration
 */
export class MessageInputWithTyping extends PureComponent<IMessageInputWithTypingProps> {
  private state = {
    message: ''
  };

  private handleInputChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    const value = e.target.value;
    this.setState({ message: value });
        
    // Typing indicator would be handled by parent component
    // This is a simplified version - in real implementation would integrate with typing service
  };

  private handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>): void => {
    if (e.key === 'Enter' && this.state.message.trim()) {
      this.props.onSendMessage(this.state.message.trim());
      this.setState({ message: '' });
    }
  };

  private handleBlur = (): void => {
    // Stop typing indicator would be handled by parent component
  };

  private handleSendClick = (): void => {
    if (this.state.message.trim()) {
      this.props.onSendMessage(this.state.message.trim());
      this.setState({ message: '' });
    }
  };

  public override render(): ReactNode {
    const { 
      placeholder = 'Type a message...', 
      sendButtonText = 'Send',
      className = '' 
    } = this.props;
    const { message } = this.state;

    return (
      <Container 
        className={`${this.getContainerStyles()} ${className}`}
        padding="sm"
        backgroundColor="white"
      >
        <Container className={this.getInputContainerStyles()}>
          <input
            type="text"
            value={message}
            onChange={this.handleInputChange}
            onKeyPress={this.handleKeyPress}
            onBlur={this.handleBlur}
            placeholder={placeholder}
            className={this.getInputStyles()}
          />
          <Button
            onClick={this.handleSendClick}
            disabled={!message.trim()}
            variant="primary"
            size="sm"
            className={this.getButtonStyles()}
          >
            {sendButtonText}
          </Button>
        </Container>
      </Container>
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

export default MessageInputWithTyping;
