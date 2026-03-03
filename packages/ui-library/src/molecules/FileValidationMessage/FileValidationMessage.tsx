/** @jsx jsx */
/** @jsxFrag */
import { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';
import Container from '../../atoms/Container';
import Text from '../../atoms/Text';

export interface IFileValidationMessageProps {
  /** Validation message type */
  type?: 'error' | 'warning' | 'success' | 'info';
  /** Message to display */
  message: string;
  /** Whether to show an icon */
  showIcon?: boolean;
  /** Custom icon to display */
  icon?: string;
  /** Whether the message can be dismissed */
  dismissible?: boolean;
  /** Callback when message is dismissed */
  onDismiss?: () => void;
  /** Additional CSS class name */
  className?: string;
}

/**
 * File Validation Message Molecule Component
 * 
 * Displays validation messages for file uploads with different types and styling
 */
export class FileValidationMessage extends PureComponent<IFileValidationMessageProps> {
  private getMessageIcon = (type: string): string => {
    switch (type) {
      case 'error': return '🚨';
      case 'warning': return '⚠️';
      case 'success': return '✅';
      case 'info': return 'ℹ️';
      default: return 'ℹ️';
    }
  };

  private getMessageStyles = (type: string): string => {
    switch (type) {
      case 'error':
        return css`
          padding: 12px;
          background: #fef2f2;
          border: 1px solid #fecaca;
          border-radius: 6px;
          margin-bottom: 12px;
        `;
      case 'warning':
        return css`
          padding: 12px;
          background: #fffbeb;
          border: 1px solid #fed7aa;
          border-radius: 6px;
          margin-bottom: 12px;
        `;
      case 'success':
        return css`
          padding: 12px;
          background: #f0fdf4;
          border: 1px solid #bbf7d0;
          border-radius: 6px;
          margin-bottom: 12px;
        `;
      case 'info':
        return css`
          padding: 12px;
          background: #eff6ff;
          border: 1px solid #bfdbfe;
          border-radius: 6px;
          margin-bottom: 12px;
        `;
      default:
        return css`
          padding: 12px;
          background: #f9fafb;
          border: 1px solid #e5e7eb;
          border-radius: 6px;
          margin-bottom: 12px;
        `;
    }
  };

  private getMessageColor = (type: string): string => {
    switch (type) {
      case 'error': return '#dc2626';
      case 'warning': return '#d97706';
      case 'success': return '#16a34a';
      case 'info': return '#2563eb';
      default: return '#6b7280';
    }
  };

  public override render(): ReactNode {
    const { 
      type = 'info', 
      message, 
      showIcon = true, 
      icon,
      dismissible = false,
      onDismiss,
      className = '' 
    } = this.props;

    const displayIcon = icon || this.getMessageIcon(type);
    const messageColor = this.getMessageColor(type);

    return (
      <Container className={`${this.getMessageStyles(type)} ${className}`}>
        <Container className={this.getMessageContentStyles()}>
          {showIcon && (
            <Text className={this.getIconStyles()} size="16px">
              {displayIcon}
            </Text>
          )}
          
          <Text className={this.getTextStyles()} size="12px" color={messageColor}>
            {message}
          </Text>
          
          {dismissible && (
            <button
              onClick={onDismiss}
              className={this.getDismissButtonStyles()}
              aria-label="Dismiss message"
            >
              <Text size="16px" color={messageColor}>×</Text>
            </button>
          )}
        </Container>
      </Container>
    );
  }

  // Style methods
  private getMessageContentStyles = (): string => css`
    display: flex;
    align-items: center;
    gap: 8px;
  `;

  private getIconStyles = (): string => css`
    flex-shrink: 0;
  `;

  private getTextStyles = (): string => css`
    flex: 1;
    line-height: 1.4;
  `;

  private getDismissButtonStyles = (): string => css`
    background: none;
    border: none;
    padding: 0;
    margin: 0;
    cursor: pointer;
    border-radius: 2px;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 20px;
    height: 20px;
    flex-shrink: 0;
    
    &:hover {
      background: rgba(0, 0, 0, 0.1);
    }
    
    &:focus {
      outline: 2px solid currentColor;
      outline-offset: 1px;
    }
  `;
}

export default FileValidationMessage;
