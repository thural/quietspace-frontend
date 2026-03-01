/** @jsx jsx */
/** @jsxFrag */
import * as React from 'react';
import { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';

// Mock components for now - in real implementation these would be the actual components
const MockContainer = ({ children, className }: { children: ReactNode; className?: string }) => (
  <div className={`${css`
    // Container styles
  `} ${className || ''}`}>
    {children}
  </div>
);

const MockEmojiInput = ({ 
  value, 
  onChange, 
  onFocus, 
  onBlur, 
  onEnter, 
  placeholder, 
  enabled,
  className 
}: {
  value: string;
  onChange: (value: string) => void;
  onFocus: () => void;
  onBlur: () => void;
  onEnter: (value: string) => void;
  placeholder: string;
  enabled: boolean;
  className?: string;
}) => (
  <div className={css`
    position: relative;
  `}>
    <input
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      onFocus={onFocus}
      onBlur={onBlur}
      onKeyDown={(e) => {
        if (e.key === 'Enter') {
          onEnter(value);
        }
      }}
      placeholder={placeholder}
      disabled={!enabled}
      className={`${css`
        width: 100%;
        padding: 12px 16px;
        border: 1px solid #d1d5db;
        border-radius: 8px;
        font-size: 14px;
        outline: none;
        
        &:focus {
          border-color: #3b82f6;
          box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.1);
        }
        
        &:disabled {
          background: #f9fafb;
          cursor: not-allowed;
        }
      `} ${className || ''}`}
    />
    <span className={css`
      position: absolute;
      right: 12px;
      top: 50%;
      transform: translateY(-50%);
      color: #6b7280;
      cursor: pointer;
    `}>
      😊
    </span>
  </div>
);

const MockFormStyled = ({ children, className }: { children: ReactNode; className?: string }) => (
  <div className={`${css`
    // Form styles
  `} ${className || ''}`}>
    {children}
  </div>
);

const MockPresenceIndicator = ({ userId, showStatus, showTyping }: { 
  userId: string; 
  showStatus: boolean; 
  showTyping: boolean; 
}) => (
  <div className={css`
    display: flex;
    align-items: center;
    gap: 8px;
  `}>
    <div className={css`
      width: 12px;
      height: 12px;
      background: #10b981;
      border-radius: 50%;
    `} />
    {showStatus && (
      <span className={css`
        font-size: 14px;
        color: #4b5563;
      `}>
        Online
      </span>
    )}
  </div>
);

// Mock hooks
const mockUseTypingIndicator = (userId: string, chatId: string) => ({
  startTyping: () => console.log('Started typing'),
  stopTyping: () => console.log('Stopped typing')
});

const mockUseUserQueries = () => ({
  getSignedUserElseThrow: () => ({ id: 'current-user' })
});

interface IEnhancedMessageInputProps {
  value: string;
  onChange: (value: string) => void;
  onEnter: (value: string) => void;
  placeholder: string;
  enabled: boolean;
  chatId: string;
  onTypingStart?: () => void;
  onTypingStop?: () => void;
}

interface IEnhancedMessageInputState {
  isFocused: boolean;
  showTypingIndicator: boolean;
}

/**
 * Enhanced Message Input Class Component
 * 
 * Enhanced MessageInput component for sending messages with real-time typing indicators.
 */
export class EnhancedMessageInput extends PureComponent<IEnhancedMessageInputProps, IEnhancedMessageInputState> {
  private messageInput = React.createRef<HTMLInputElement>();
  private typingTimeout: NodeJS.Timeout | null = null;
  private typingIndicator: any = null;

  constructor(props: IEnhancedMessageInputProps) {
    super(props);
    
    this.state = {
      isFocused: false,
      showTypingIndicator: false
    };
  }

  public override componentDidMount(): void {
    const { getSignedUserElseThrow } = mockUseUserQueries();
    const user = getSignedUserElseThrow();
    this.typingIndicator = mockUseTypingIndicator(user.id, this.props.chatId);
  }

  public override componentWillUnmount(): void {
    this.cleanup();
  }

  private cleanup = (): void => {
    if (this.typingTimeout) {
      clearTimeout(this.typingTimeout);
      this.typingTimeout = null;
    }
  };

  private handleChange = (newValue: string): void => {
    const { onChange, enabled, onTypingStart, onTypingStop } = this.props;
    const { showTypingIndicator } = this.state;

    onChange(newValue);

    // Start typing indicator if user is typing
    if (newValue.trim() && enabled) {
      if (!showTypingIndicator) {
        this.setState({ showTypingIndicator: true });
        this.typingIndicator.startTyping();
        onTypingStart?.();
      }
    } else {
      // Stop typing if input is empty
      if (showTypingIndicator) {
        this.setState({ showTypingIndicator: false });
        this.typingIndicator.stopTyping();
        onTypingStop?.();
      }
    }
  };

  private handleEnter = (value: string): void => {
    const { onEnter, onTypingStop } = this.props;
    const { showTypingIndicator } = this.state;

    // Stop typing when message is sent
    if (showTypingIndicator) {
      this.setState({ showTypingIndicator: false });
      this.typingIndicator.stopTyping();
      onTypingStop?.();
    }

    onEnter(value);
  };

  private handleFocus = (): void => {
    this.setState({ isFocused: true });
  };

  private handleBlur = (): void => {
    this.setState({ isFocused: false });
    
    // Stop typing when input loses focus
    const { showTypingIndicator } = this.state;
    const { onTypingStop } = this.props;
    
    if (showTypingIndicator) {
      this.setState({ showTypingIndicator: false });
      this.typingIndicator.stopTyping();
      onTypingStop?.();
    }
  };

  // Auto-stop typing after 3 seconds of inactivity
  private setupTypingTimeout = (): void => {
    const { showTypingIndicator } = this.state;
    const { onTypingStop } = this.props;

    if (showTypingIndicator) {
      this.typingTimeout = setTimeout(() => {
        this.setState({ showTypingIndicator: false });
        this.typingIndicator.stopTyping();
        onTypingStop?.();
      }, 3000);
    }
  };

  public override componentDidUpdate(prevProps: IEnhancedMessageInputProps, prevState: IEnhancedMessageInputState): void {
    if (prevState.showTypingIndicator !== this.state.showTypingIndicator) {
      this.setupTypingTimeout();
    }
  }

  public override render(): ReactNode {
    const { value, placeholder, enabled } = this.props;
    const { isFocused, showTypingIndicator } = this.state;

    // Mock user for presence indicator
    const user = { id: 'current-user' };

    return (
      <MockContainer className={this.getInputSectionStyles()}>
        {/* Typing indicator */}
        {showTypingIndicator && (
          <div className={this.getTypingIndicatorStyles()}>
            <div className={this.getTypingContentStyles()}>
              <div className={this.getTypingDotsStyles()}>
                <div className={this.getTypingDotStyles()}></div>
                <div className={this.getTypingDotStyles()} style={{ animationDelay: '0.1s' }}></div>
                <div className={this.getTypingDotStyles()} style={{ animationDelay: '0.2s' }}></div>
              </div>
              <span className={this.getTypingTextStyles()}>You are typing...</span>
            </div>
          </div>
        )}

        {/* User presence indicator */}
        <div className={this.getPresenceSectionStyles()}>
          <div className={this.getPresenceContentStyles()}>
            <div className={this.getPresenceInfoStyles()}>
              <span className={this.getPresenceLabelStyles()}>Status:</span>
              <MockPresenceIndicator
                userId={user.id}
                showStatus={true}
                showTyping={false}
              />
            </div>
            {isFocused && (
              <span className={this.getActiveStatusStyles()}>Active</span>
            )}
          </div>
        </div>

        {/* Main input */}
        <MockFormStyled className={this.getInputFormStyles()}>
          <MockEmojiInput
            value={value}
            onChange={this.handleChange}
            onFocus={this.handleFocus}
            onBlur={this.handleBlur}
            onEnter={this.handleEnter}
            placeholder={placeholder}
            enabled={enabled}
            className={this.getMessageInputStyles()}
          />
        </MockFormStyled>
      </MockContainer>
    );
  }

  // Style methods
  private getInputSectionStyles = (): string => css`
    // Input section styles
  `;

  private getTypingIndicatorStyles = (): string => css`
    padding: 12px 16px;
    background: #eff6ff;
    border-top: 1px solid #dbeafe;
    color: #1e40af;
    font-size: 14px;
  `;

  private getTypingContentStyles = (): string => css`
    display: flex;
    align-items: center;
    gap: 8px;
  `;

  private getTypingDotsStyles = (): string => css`
    display: flex;
    gap: 4px;
  `;

  private getTypingDotStyles = (): string => css`
    width: 8px;
    height: 8px;
    background: #3b82f6;
    border-radius: 50%;
    animation: bounce 1.4s ease-in-out infinite;
    
    @keyframes bounce {
      0%, 80%, 100% { transform: scale(0); }
      40% { transform: scale(1); }
    }
  `;

  private getTypingTextStyles = (): string => css`
    font-size: 12px;
    color: #1e40af;
  `;

  private getPresenceSectionStyles = (): string => css`
    padding: 12px 16px;
    border-top: 1px solid #e5e7eb;
    background: #f9fafb;
  `;

  private getPresenceContentStyles = (): string => css`
    display: flex;
    align-items: center;
    justify-content: space-between;
  `;

  private getPresenceInfoStyles = (): string => css`
    display: flex;
    align-items: center;
    gap: 8px;
  `;

  private getPresenceLabelStyles = (): string => css`
    font-size: 14px;
    color: #4b5563;
  `;

  private getActiveStatusStyles = (): string => css`
    font-size: 12px;
    color: #059669;
  `;

  private getInputFormStyles = (): string => css`
    // Input form styles
  `;

  private getMessageInputStyles = (): string => css`
    // Message input styles
  `;
}

export default EnhancedMessageInput;
