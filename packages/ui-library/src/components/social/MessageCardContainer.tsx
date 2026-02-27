/**
 * Message Card Container Component
 * 
 * Enterprise container component that manages message card state and business logic.
 * Handles hover states, delete operations, and user interactions while keeping the
 * MessageCard component pure and focused on rendering.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import React, { PureComponent, ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import MessageCard, { IMessageCardProps, MessageStatus, MessageVariant, IMessageSender } from './MessageCard';

/**
 * Message Card Container Props Interface
 */
export interface IMessageCardContainerProps extends Omit<IMessageCardProps, 'isHovered' | 'isDeleting' | 'onDelete'> {
  /** Theme object for token access (required for enterprise consistency) */
  theme: ThemeTokens;
  /** Enable hover management */
  enableHoverManagement?: boolean;
  /** Enable delete functionality */
  enableDelete?: boolean;
  /** Analytics handler */
  onAnalytics?: (action: string, data: any) => void;
  /** Delete confirmation handler */
  onDeleteConfirm?: (id: string) => Promise<boolean>;
  /** Auto-delete delay in milliseconds */
  autoDeleteDelay?: number;
  /** Message priority */
  priority?: 'low' | 'medium' | 'high';
}

/**
 * Message Card Container State Interface
 */
interface IMessageCardContainerState {
  /** Is hovered */
  isHovered: boolean;
  /** Is deleting */
  isDeleting: boolean;
  /** Delete confirmation showing */
  showDeleteConfirm: boolean;
}

/**
 * Message Card Container Component
 * 
 * Enterprise container with comprehensive message card management:
 * - Hover state management with accessibility
 * - Delete operations with confirmation
 * - Analytics tracking
 * - Priority-based styling
 * - Auto-delete functionality
 */
export class MessageCardContainer extends PureComponent<IMessageCardContainerProps, IMessageCardContainerState> {
  static displayName = 'MessageCardContainer';

  static defaultProps: Partial<IMessageCardContainerProps> = {
    enableHoverManagement: true,
    enableDelete: true,
    autoDeleteDelay: 0,
    priority: 'medium'
  };

  private deleteTimer: NodeJS.Timeout | null = null;

  constructor(props: IMessageCardContainerProps) {
    super(props);
    
    this.state = {
      isHovered: false,
      isDeleting: false,
      showDeleteConfirm: false
    };
  }

  /**
   * Component will unmount - cleanup timers
   */
  componentWillUnmount(): void {
    if (this.deleteTimer) {
      clearTimeout(this.deleteTimer);
      this.deleteTimer = null;
    }
  }

  /**
   * Handle mouse enter event
   */
  private handleMouseEnter = (): void => {
    const { enableHoverManagement, onAnalytics } = this.props;
    
    if (enableHoverManagement) {
      this.setState({ isHovered: true });
      onAnalytics?.('message_card_hover', { 
        messageId: this.props.id,
        timestamp: Date.now()
      });
    }
  };

  /**
   * Handle mouse leave event
   */
  private handleMouseLeave = (): void => {
    const { enableHoverManagement, onAnalytics } = this.props;
    
    if (enableHoverManagement) {
      this.setState({ isHovered: false });
      onAnalytics?.('message_card_leave', { 
        messageId: this.props.id,
        timestamp: Date.now()
      });
    }
  };

  /**
   * Handle delete request
   */
  private handleDeleteRequest = (): void => {
    const { enableDelete, onDeleteConfirm, onAnalytics, autoDeleteDelay } = this.props;
    
    if (!enableDelete) return;

    onAnalytics?.('message_delete_request', { 
      messageId: this.props.id,
      timestamp: Date.now()
    });

    if (onDeleteConfirm) {
      this.setState({ showDeleteConfirm: true });
    } else {
      this.performDelete();
    }
  };

  /**
   * Confirm delete operation
   */
  private handleDeleteConfirm = async (): Promise<void> => {
    const { onDeleteConfirm, onAnalytics } = this.props;
    
    if (onDeleteConfirm) {
      const confirmed = await onDeleteConfirm(this.props.id);
      if (confirmed) {
        this.performDelete();
      }
    }
    
    this.setState({ showDeleteConfirm: false });
    
    onAnalytics?.('message_delete_confirm', { 
      messageId: this.props.id,
      confirmed,
      timestamp: Date.now()
    });
  };

  /**
   * Cancel delete operation
   */
  private handleDeleteCancel = (): void => {
    const { onAnalytics } = this.props;
    
    this.setState({ showDeleteConfirm: false });
    
    onAnalytics?.('message_delete_cancel', { 
      messageId: this.props.id,
      timestamp: Date.now()
    });
  };

  /**
   * Perform actual delete operation
   */
  private performDelete = (): void => {
    const { onDelete, onAnalytics, autoDeleteDelay } = this.props;
    
    if (autoDeleteDelay && autoDeleteDelay > 0) {
      this.setState({ isDeleting: true });
      
      this.deleteTimer = setTimeout(() => {
        this.executeDelete();
      }, autoDeleteDelay);
    } else {
      this.executeDelete();
    }
  };

  /**
   * Execute delete with error handling
   */
  private executeDelete = (): void => {
    const { onDelete, onAnalytics } = this.props;
    
    onAnalytics?.('message_delete_execute', { 
      messageId: this.props.id,
      timestamp: Date.now()
    });

    if (onDelete) {
      onDelete(this.props.id).catch((error) => {
        this.setState({ isDeleting: false });
        onAnalytics?.('message_delete_error', { 
          messageId: this.props.id,
          error: error?.message || 'Unknown error',
          timestamp: Date.now()
        });
      });
    }
  };

  /**
   * Get current error state
   */
  public getErrorState = () => {
    return {
      isHovered: this.state.isHovered,
      isDeleting: this.state.isDeleting,
      showDeleteConfirm: this.state.showDeleteConfirm
    };
  };

  /**
   * Set hover state programmatically
   */
  public setHovered = (isHovered: boolean): void => {
    this.setState({ isHovered });
  };

  /**
   * Set deleting state programmatically
   */
  public setDeleting = (isDeleting: boolean): void => {
    this.setState({ isDeleting });
  };

  /**
   * Main render method
   */
  override render(): ReactNode {
    const { theme, ...restProps } = this.props;
    const { isHovered, isDeleting, showDeleteConfirm } = this.state;

    if (!theme) {
      throw new Error('MessageCardContainer requires a theme prop');
    }

    return (
      <div>
        <MessageCard
          {...restProps}
          theme={theme}
          isHovered={isHovered}
          isDeleting={isDeleting}
          onDelete={this.handleDeleteRequest}
          onMouseEnter={this.handleMouseEnter}
          onMouseLeave={this.handleMouseLeave}
        />
        
        {showDeleteConfirm && (
          <div
            style={{
              position: 'absolute',
              top: '100%',
              left: 0,
              right: 0,
              background: theme.colors.background.primary,
              border: `1px solid ${theme.colors.border.medium}`,
              borderRadius: theme.radius.md,
              padding: theme.spacing.sm,
              boxShadow: theme.shadows.md,
              zIndex: 1000
            }}
          >
            <div style={{ marginBottom: theme.spacing.sm }}>
              <p style={{ 
                margin: 0, 
                color: theme.colors.text.primary,
                fontSize: theme.typography.fontSize.sm 
              }}>
                Delete this message?
              </p>
              <div style={{ 
                display: 'flex', 
                gap: theme.spacing.sm, 
                marginTop: theme.spacing.sm 
              }}>
                <button
                  onClick={this.handleDeleteConfirm}
                  style={{
                    padding: `${theme.spacing.xs} ${theme.spacing.sm}`,
                    background: theme.colors.danger[500],
                    color: theme.colors.text.inverse,
                    border: 'none',
                    borderRadius: theme.radius.sm,
                    cursor: 'pointer'
                  }}
                >
                  Delete
                </button>
                <button
                  onClick={this.handleDeleteCancel}
                  style={{
                    padding: `${theme.spacing.xs} ${theme.spacing.sm}`,
                    background: theme.colors.background.tertiary,
                    color: theme.colors.text.primary,
                    border: `1px solid ${theme.colors.border.medium}`,
                    borderRadius: theme.radius.sm,
                    cursor: 'pointer'
                  }}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }
}

export default MessageCardContainer;
