/** @jsx jsx */
/** @jsxFrag */
import { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';
import Container from '../../atoms/Container';
import Text from '../../atoms/Text';

export interface IPresenceIndicatorProps {
  /** User ID to display presence for */
  userId: string;
  /** Current presence status */
  status?: 'online' | 'away' | 'busy' | 'offline';
  /** Whether to show status text */
  showStatus?: boolean;
  /** Whether to show typing indicator */
  showTyping?: boolean;
  /** Whether user is currently typing */
  isTyping?: boolean;
  /** Additional CSS class name */
  className?: string;
}

/**
 * Presence Indicator Molecule Component
 * 
 * Displays user presence status with colored indicator and optional typing indicator
 */
export class PresenceIndicator extends PureComponent<IPresenceIndicatorProps> {
  private getStatusColor = (status: string): string => {
    switch (status) {
      case 'online': return '#10b981';
      case 'away': return '#f59e0b';
      case 'busy': return '#ef4444';
      case 'offline': return '#9ca3af';
      default: return '#9ca3af';
    }
  };

  private getStatusText = (status: string): string => {
    switch (status) {
      case 'online': return 'Online';
      case 'away': return 'Away';
      case 'busy': return 'Busy';
      case 'offline': return 'Offline';
      default: return 'Unknown';
    }
  };

  public override render(): ReactNode {
    const { 
      status = 'offline', 
      showStatus = true, 
      showTyping = true, 
      isTyping = false, 
      className = '' 
    } = this.props;

    return (
      <Container 
        className={`${this.getContainerStyles()} ${className}`}
        display="flex"
        alignItems="center"
        gap="sm"
      >
        <Container className={this.getIndicatorWrapperStyles()} position="relative">
          <Container 
            className={this.getStatusIndicatorStyles()}
            style={{ backgroundColor: this.getStatusColor(status) }}
          />
          {isTyping && showTyping && (
            <Container className={this.getTypingIndicatorStyles()} />
          )}
        </Container>
        
        {showStatus && (
          <Text 
            className={this.getStatusTextStyles()}
            size="sm"
            color="secondary"
          >
            {this.getStatusText(status)}
          </Text>
        )}
      </Container>
    );
  }

  // Style methods
  private getContainerStyles = (): string => css`
    display: flex;
    align-items: center;
    gap: 8px;
  `;

  private getIndicatorWrapperStyles = (): string => css`
    position: relative;
  `;

  private getStatusIndicatorStyles = (): string => css`
    width: 12px;
    height: 12px;
    border-radius: 50%;
  `;

  private getTypingIndicatorStyles = (): string => css`
    position: absolute;
    top: -4px;
    right: -4px;
    width: 8px;
    height: 8px;
    background: #3b82f6;
    border-radius: 50%;
    animation: pulse 1.5s ease-in-out infinite;
    
    @keyframes pulse {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.5; }
    }
  `;

  private getStatusTextStyles = (): string => css`
    font-size: 14px;
    color: #4b5563;
  `;
}

export default PresenceIndicator;
