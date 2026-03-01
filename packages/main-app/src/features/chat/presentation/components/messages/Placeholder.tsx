/** @jsx jsx */
/** @jsxFrag */
import { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';

// Mock types
interface JSXElementConstructor<P = any> {
  (props: P): ReactNode;
}

interface MockFlexContainerProps {
  children: ReactNode;
  className?: string;
}

const MockFlexContainer: React.FC<MockFlexContainerProps> = ({ children, className }) => (
  <div className={css`
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 200px;
    ${className}
  `}>
    {children}
  </div>
);

interface MockPrivateBlockProps {
  Icon: JSXElementConstructor<any>;
  message: string;
  type?: string;
}

const MockPrivateBlock: React.FC<MockPrivateBlockProps> = ({ Icon, message, type = 'h3' }) => {
  const HeadingTag = type as keyof JSX.IntrinsicElements;
  
  return (
    <div className={css`
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      padding: 20px;
      background: white;
      border: 1px solid #e5e7eb;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
      max-width: 400px;
    `}>
      <div className={css`
        margin-bottom: 16px;
      `}>
        <Icon className={css`
          font-size: 48px;
          color: #6b7280;
        `} />
      </div>
      
      <HeadingTag className={css`
        font-size: 18px;
        font-weight: 600;
        color: #374151;
        margin: 0 0 8px 0;
        line-height: 1.4;
      `}>
        {message}
      </HeadingTag>
      
      <p className={css`
        font-size: 14px;
        color: #6b7280;
        margin: 0;
        line-height: 1.5;
      `}>
        No content available at the moment. Please check back later.
      </p>
    </div>
  );
};

interface IPlaceholderProps {
  message: string;
  Icon: JSXElementConstructor<any>;
  type?: string;
}

interface IPlaceholderState {
  error?: Error | null;
}

/**
 * Placeholder Class Component
 * 
 * Enterprise placeholder component with customizable icons
 * and messages for empty states.
 */
class Placeholder extends PureComponent<IPlaceholderProps, IPlaceholderState> {
  constructor(props: IPlaceholderProps) {
    super(props);
    
    this.state = {
      error: null
    };
  }

  public override componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
    console.error('Placeholder caught an error:', error, errorInfo);
    this.setState({ error });
  }

  /**
   * Render error state
   */
  private renderError = (error: Error): ReactNode => {
    return (
      <div className={css`
        display: flex;
        align-items: center;
        justify-content: center;
        min-height: 200px;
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
          `}>🚨 Placeholder Error</h3>
          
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

  public override render(): ReactNode {
    const { message, Icon, type = 'h3' } = this.props;
    const { error } = this.state;

    if (error) {
      return this.renderError(error);
    }

    return (
      <MockFlexContainer className={css`
        background: #f9fafb;
        border: 1px solid #e5e7eb;
        border-radius: 8px;
      `}>
        <MockPrivateBlock
          Icon={Icon}
          message={message}
          type={type}
        />
      </MockFlexContainer>
    );
  }
}

export default Placeholder;
