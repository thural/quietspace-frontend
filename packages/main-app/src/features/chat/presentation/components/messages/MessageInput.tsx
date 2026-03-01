/** @jsx jsx */
/** @jsxFrag */
import { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';

// Mock types
interface ConsumerFn {
  (value: any): void;
}

interface MockEmojiInputProps {
  value: string;
  onChange: ConsumerFn;
  placeholder: string;
  disabled?: boolean;
}

const MockEmojiInput: React.FC<MockEmojiInputProps> = ({ 
  value, 
  onChange, 
  placeholder, 
  disabled 
}) => (
  <textarea
    value={value}
    onChange={(e) => onChange(e.target.value)}
    placeholder={placeholder}
    disabled={disabled}
    className={css`
      width: 100%;
      min-height: 40px;
      padding: 8px 12px;
      border: 1px solid #e5e7eb;
      border-radius: 8px;
      font-size: 14px;
      line-height: 1.4;
      resize: vertical;
      
      &:focus {
        outline: none;
        border-color: #3b82f6;
        box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
      }
      
      &:disabled {
        background: #f9fafb;
        color: #6b7280;
        cursor: not-allowed;
      }
    `}
  />
);

interface MockFormStyledProps {
  children: ReactNode;
  onSubmit?: (e: React.FormEvent) => void;
}

const MockFormStyled: React.FC<MockFormStyledProps> = ({ children, onSubmit }) => (
  <form onSubmit={onSubmit} className={css`
    display: flex;
    flex-direction: column;
    gap: 8px;
  `}>
    {children}
  </form>
);

interface MockInputSectionProps {
  children: ReactNode;
}

const MockInputSection: React.FC<MockInputSectionProps> = ({ children }) => (
  <div className={css`
    display: flex;
    flex-direction: column;
    gap: 8px;
  `}>
    {children}
  </div>
);

interface IMessageInputProps {
  value: string;
  onChange: ConsumerFn;
  onEnter: ConsumerFn;
  placeholder: string;
  enabled: boolean;
}

interface IMessageInputState {
  chatId?: string;
  error?: Error | null;
}

/**
 * MessageInput Class Component
 * 
 * Enterprise message input component with emoji support,
 * typing indicators, and enhanced functionality.
 */
class MessageInput extends PureComponent<IMessageInputProps, IMessageInputState> {
  private inputRef = React.createRef<HTMLTextAreaElement>();

  constructor(props: IMessageInputProps) {
    super(props);
    
    this.state = {
      chatId: undefined,
      error: null
    };
  }

  public override componentDidMount(): void {
    this.initializeComponent();
  }

  public override componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
    console.error('MessageInput caught an error:', error, errorInfo);
    this.setState({ error });
  }

  /**
   * Initialize component with mock chat ID
   */
  private initializeComponent = (): void => {
    // Mock chat ID for demonstration
    this.setState({ chatId: 'chat123' });
  };

  /**
   * Handle form submission
   */
  private handleSubmit = (e: React.FormEvent): void => {
    e.preventDefault();
    const { onEnter } = this.props;
    onEnter(this.props.value);
  };

  /**
   * Handle key press events
   */
  private handleKeyDown = (e: React.KeyboardEvent): void => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      this.handleSubmit(e as any);
    }
  };

  /**
   * Handle typing start
   */
  private handleTypingStart = (): void => {
    console.log('User started typing');
  };

  /**
   * Handle typing stop
   */
  private handleTypingStop = (): void => {
    console.log('User stopped typing');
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
        min-height: 120px;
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
          `}>🚨 Message Input Error</h3>
          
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

  /**
   * Render enhanced message input with typing indicators
   */
  private renderEnhancedInput = (): ReactNode => {
    const { value, onChange, placeholder, enabled } = this.props;
    const { chatId } = this.state;

    return (
      <MockFormStyled onSubmit={this.handleSubmit}>
        <MockInputSection>
          <div className={css`
            position: relative;
          `}>
            <MockEmojiInput
              value={value}
              onChange={onChange}
              placeholder={placeholder}
              disabled={!enabled}
            />
            
            {/* Typing indicator */}
            <div className={css`
              position: absolute;
              bottom: -20px;
              left: 0;
              font-size: 12px;
              color: #6b7280;
              font-style: italic;
            `}>
              {enabled ? 'User is typing...' : 'Input disabled'}
            </div>
          </div>
          
          {/* Action buttons */}
          <div className={css`
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-top: 8px;
          `}>
            <div className={css`
              font-size: 12px;
              color: #6b7280;
            `}>
              Chat ID: {chatId}
            </div>
            
            <div className={css`
              display: flex;
              gap: 8px;
            `}>
              <button
                type="button"
                onClick={() => onChange('')}
                className={css`
                  padding: 4px 8px;
                  background: #6b7280;
                  color: white;
                  border: none;
                  border-radius: 4px;
                  font-size: 12px;
                  cursor: pointer;
                  
                  &:hover {
                    background: #4b5563;
                  }
                `}
              >
                Clear
              </button>
              
              <button
                type="submit"
                disabled={!enabled || !value.trim()}
                className={css`
                  padding: 6px 12px;
                  background: ${enabled && value.trim() ? '#3b82f6' : '#9ca3af'};
                  color: white;
                  border: none;
                  border-radius: 4px;
                  font-size: 12px;
                  font-weight: 500;
                  cursor: ${enabled && value.trim() ? 'pointer' : 'not-allowed'};
                  transition: background-color 0.2s ease;
                  
                  &:hover {
                    background: ${enabled && value.trim() ? '#2563eb' : '#9ca3af'};
                  }
                `}
              >
                Send
              </button>
            </div>
          </div>
        </MockInputSection>
      </MockFormStyled>
    );
  };

  /**
   * Render basic message input
   */
  private renderBasicInput = (): ReactNode => {
    const { value, onChange, placeholder, enabled } = this.props;

    return (
      <MockFormStyled onSubmit={this.handleSubmit}>
        <MockInputSection>
          <MockEmojiInput
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            disabled={!enabled}
          />
          
          <button
            type="submit"
            disabled={!enabled || !value.trim()}
            className={css`
              padding: 8px 16px;
              background: ${enabled && value.trim() ? '#3b82f6' : '#9ca3af'};
              color: white;
              border: none;
              border-radius: 6px;
              font-size: 14px;
              font-weight: 500;
              cursor: ${enabled && value.trim() ? 'pointer' : 'not-allowed'};
              transition: background-color 0.2s ease;
              
              &:hover {
                background: ${enabled && value.trim() ? '#2563eb' : '#9ca3af'};
              }
            `}
          >
            Send Message
          </button>
        </MockInputSection>
      </MockFormStyled>
    );
  };

  public override render(): ReactNode {
    const { error, chatId } = this.state;

    if (error) {
      return this.renderError(error);
    }

    // If chatId is available, use enhanced version with typing indicators
    if (chatId) {
      return this.renderEnhancedInput();
    }

    // Otherwise, render basic version
    return this.renderBasicInput();
  }
}

export default MessageInput;
