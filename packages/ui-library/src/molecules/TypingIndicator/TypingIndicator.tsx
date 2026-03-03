/** @jsx jsx */
/** @jsxFrag */
import { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';
import Container from '../../atoms/Container';
import Text from '../../atoms/Text';

export interface ITypingIndicatorProps {
  /** List of typing user names */
  typingUsers?: string[];
  /** Additional CSS class name */
  className?: string;
}

/**
 * Typing Indicator Molecule Component
 * 
 * Displays typing indicators with animated dots and user count
 */
export class TypingIndicator extends PureComponent<ITypingIndicatorProps> {
  private getTypingText = (): string => {
    const { typingUsers = [] } = this.props;
    
    if (typingUsers.length === 1) {
      return 'Someone is typing...';
    } else if (typingUsers.length === 2) {
      return 'Two people are typing...';
    } else {
      return 'Several people are typing...';
    }
  };

  public override render(): ReactNode {
    const { typingUsers = [], className = '' } = this.props;

    if (typingUsers.length === 0) {
      return null;
    }

    return (
      <Container 
        className={`${this.getContainerStyles()} ${className}`}
        display="flex"
        alignItems="center"
        gap="sm"
      >
        <Container className={this.getTypingUsersStyles()} display="flex" gap="xs">
          {[0, 1, 2].map((i) => (
            <Container
              key={i}
              className={this.getTypingDotStyles()}
              style={{ animationDelay: `${i * 0.1}s` }}
            />
          ))}
        </Container>
        <Text 
          className={this.getTypingTextStyles()}
          size="sm"
          color="secondary"
          italic
        >
          {this.getTypingText()}
        </Text>
      </Container>
    );
  }

  // Style methods
  private getContainerStyles = (): string => css`
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 14px;
    color: #6b7280;
    font-style: italic;
  `;

  private getTypingUsersStyles = (): string => css`
    display: flex;
    gap: 4px;
  `;

  private getTypingDotStyles = (): string => css`
    width: 4px;
    height: 4px;
    background: #9ca3af;
    border-radius: 50%;
    animation: bounce 1.4s ease-in-out infinite;
    
    @keyframes bounce {
      0%, 80%, 100% { transform: scale(0); }
      40% { transform: scale(1); }
    }
  `;

  private getTypingTextStyles = (): string => css`
    font-size: 14px;
  `;
}

export default TypingIndicator;
