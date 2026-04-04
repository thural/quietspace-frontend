/** @jsx jsx */
import { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';

// Temporary compatibility types until packages are built
interface IHeaderProps {
  title: string;
  variant?: 'default' | 'compact' | 'prominent';
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  avatar?: {
    src?: string;
    fallback?: string;
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
    shape?: 'circle' | 'square' | 'rounded';
  };
  actions?: Array<{
    id: string;
    icon?: string;
    label?: string;
    onClick?: () => void;
    variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  }>;
  clickable?: boolean;
  className?: string;
  testId?: string;
  theme: any;
}

// Temporary Header component until UI-Library is built
const Header = ({
  title,
  variant = 'default',
  size = 'md',
  avatar,
  actions = [],
  clickable = false,
  className = '',
  testId,
  theme
}: IHeaderProps): ReactNode => {
  return (
    <div
      className={css`
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: ${variant === 'compact' ? '12px' : '16px'};
        background: white;
        border-radius: 8px;
        transition: all 0.2s ease;
        
        ${clickable ? `
          cursor: pointer;
          &:hover {
            background: #f9fafb;
          }
        ` : ''}
        
        ${className}
      `}
      data-testid={testId}
      data-component="Header"
    >
      {/* Left section: Avatar + Title */}
      <div className={css`
        display: flex;
        align-items: center;
        gap: 12px;
        flex: 1;
        min-width: 0;
      `}>
        {avatar && (
          <div className={css`
            width: ${size === 'sm' ? '32px' : '40px'};
            height: ${size === 'sm' ? '32px' : '40px'};
            background: #3b82f6;
            border-radius: ${avatar.shape === 'circle' ? '50%' : '8px'};
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            font-weight: 500;
            font-size: ${size === 'sm' ? '12px' : '14px'};
            flex-shrink: 0;
          `}>
            {avatar.fallback || 'U'}
          </div>
        )}

        <div className={css`
          display: flex;
          flex-direction: column;
          min-width: 0;
          flex: 1;
        `}>
          <h5 className={css`
            margin: 0;
            font-size: ${variant === 'prominent' ? '18px' : '16px'};
            font-weight: 600;
            color: #111827;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
          `}>
            {title}
          </h5>
        </div>
      </div>

      {/* Right section: Actions */}
      {actions.length > 0 && (
        <div className={css`
          display: flex;
          align-items: center;
          gap: 4px;
          flex-shrink: 0;
        `}>
          {actions.map((action) => (
            <button
              key={action.id}
              onClick={action.onClick}
              className={css`
                display: flex;
                align-items: center;
                justify-content: center;
                padding: 8px;
                border: none;
                border-radius: 6px;
                background: transparent;
                color: #6b7280;
                cursor: pointer;
                transition: all 0.2s ease;
                font-size: 14px;
                
                &:hover {
                  background: #f3f4f6;
                  color: #374151;
                }
                
                &:focus-visible {
                  outline: 2px solid #3b82f6;
                  outline-offset: 2px;
                }
              `}
              data-testid={`action-${action.id}`}
              aria-label={action.label || `Action ${action.id}`}
            >
              {action.icon && (
                <span className={css`
                  margin-right: ${action.label ? '4px' : '0'};
                `}>
                  {action.icon}
                </span>
              )}
              {action.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

interface IChatHeadlineProps {
  userId: string;
  recipientName: string;
  handleDeleteChat: () => void;
}

interface IChatHeadlineState {
  // No state needed for this component
}

/**
 * Chat Headline Class Component
 * 
 * Enhanced ChatHeadline component now uses the revolutionary UI-Library Header component
 * with atomic architecture and generalized patterns.
 */
export class ChatHeadline extends PureComponent<IChatHeadlineProps, IChatHeadlineState> {
  // Temporary theme until core-theming is available
  private theme = {
    colors: {
      background: {
        primary: '#ffffff',
        secondary: '#f9fafb'
      },
      text: {
        primary: '#111827',
        secondary: '#6b7280'
      },
      border: {
        light: '#e5e7eb',
        medium: '#d1d5db'
      },
      brand: {
        500: '#3b82f6',
        600: '#2563eb'
      }
    },
    spacing: {
      xs: '4px',
      sm: '8px',
      md: '12px',
      lg: '16px',
      xl: '20px'
    },
    radius: {
      sm: '6px',
      md: '8px',
      lg: '12px'
    },
    typography: {
      fontSize: {
        sm: '14px',
        md: '16px',
        lg: '18px'
      },
      fontWeight: {
        semibold: '600'
      }
    }
  };

  constructor(props: IChatHeadlineProps) {
    super(props);

    this.state = {};
  }

  public override componentDidMount(): void {
    // Component initialization logic
  }

  public override componentWillUnmount(): void {
    // Component cleanup logic
  }

  public override render(): ReactNode {
    const { userId, recipientName, handleDeleteChat } = this.props;

    return (
      <div className={this.getContainerStyles()}>
        <Header
          title={recipientName}
          variant="compact"
          size="md"
          avatar={{
            fallback: userId.charAt(0).toUpperCase(),
            size: 'md',
            shape: 'circle'
          }}
          actions={[
            {
              id: 'delete-chat',
              icon: '⋮',
              label: 'Delete chat',
              onClick: handleDeleteChat,
              variant: 'ghost'
            }
          ]}
          clickable={true}
          theme={this.theme}
          className="chat-headline"
          testId="chat-headline"
        />
      </div>
    );
  }

  // Style methods
  private getContainerStyles = (): string => css`
    border-bottom: 1px solid #e5e7eb;
    
    .chat-headline {
      border-radius: 0;
      border: none;
      padding: 16px;
      background: white;
    }
  `;
}

export default ChatHeadline;
