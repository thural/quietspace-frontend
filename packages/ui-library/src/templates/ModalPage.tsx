/**
 * Modal Page Template - Modal-based page template with ModalSystem organism
 * 
 * Provides a modal-based page layout where the main content is displayed
 * within modals. Composes ModalSystem organism with advanced modal
 * management and page-level controls.
 * 
 * @author QuietSpace UI Library
 * @version 5.0.0 - Atomic Design
 */

import * as React from 'react';
import { PureComponent, forwardRef, ReactNode, RefObject } from 'react';
import { css, cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../utils/types';
import type { BaseComponentProps } from '../utils/types';
import ModalSystem from '../organisms/modal/ModalSystem';
import NotificationSystem from '../organisms/notification/NotificationSystem';
import type { IModalConfig } from '../organisms/modal/ModalSystem';
import type { INotificationConfig } from '../organisms/notification/NotificationSystem';

/**
 * Modal page configuration interface
 */
export interface IModalPageConfig {
  /** Page title */
  title?: ReactNode;
  
  /** Page subtitle */
  subtitle?: ReactNode;
  
  /** Header content */
  header?: ReactNode;
  
  /** Sidebar content */
  sidebar?: ReactNode;
  
  /** Footer content */
  footer?: ReactNode;
  
  /** Modal configurations */
  modals: IModalConfig[];
  
  /** Whether to show sidebar */
  showSidebar?: boolean;
  
  /** Whether to show header */
  showHeader?: boolean;
  
  /** Whether to show footer */
  showFooter?: boolean;
  
  /** Modal stacking behavior */
  stacking?: 'stack' | 'replace' | 'queue';
  
  /** Maximum number of modals */
  maxModals?: number;
  
  /** Base z-index for modals */
  baseZIndex?: number;
  
  /** Whether to show modal controls */
  showControls?: boolean;
  
  /** Whether to show modal queue indicator */
  showQueueIndicator?: boolean;
  
  /** Page padding */
  padding?: ComponentSize;
  
  /** Maximum width */
  maxWidth?: string | number;
  
  /** Background overlay */
  showBackdrop?: boolean;
  
  /** Backdrop blur effect */
  backdropBlur?: false | 'sm' | 'md' | 'lg';
}

/**
 * Modal page props interface
 */
export interface IModalPageProps extends Omit<BaseComponentProps, 'ref' | 'onClick'> {
  /** Modal page configuration */
  config: IModalPageConfig;
  
  /** Notification configurations */
  notifications?: INotificationConfig[];
  
  /** Component size */
  size?: ComponentSize;
  
  /** Whether to show global notifications */
  showNotifications?: boolean;
  
  /** Maximum number of notifications */
  maxNotifications?: number;
  
  /** Modal system handlers */
  onModalAdd?: (modal: IModalConfig) => void;
  onModalRemove?: (key: string) => void;
  onModalClearAll?: () => void;
  
  /** Notification system handlers */
  onNotificationAdd?: (notification: INotificationConfig) => void;
  onNotificationRemove?: (key: string) => void;
  onNotificationClearAll?: () => void;
  
  /** Theme tokens */
  theme: ThemeTokens;
}

/**
 * Modal Page Template - Template for modal-based pages
 */
class ModalPage extends PureComponent<IModalPageProps> {
  /**
   * Handle modal system events
   */
  private handleModalAdd = (modal: IModalConfig) => {
    if (this.props.onModalAdd) {
      this.props.onModalAdd(modal);
    }
  };

  private handleModalRemove = (key: string) => {
    if (this.props.onModalRemove) {
      this.props.onModalRemove(key);
    }
  };

  private handleModalClearAll = () => {
    if (this.props.onModalClearAll) {
      this.props.onModalClearAll();
    }
  };

  /**
   * Handle notification system events
   */
  private handleNotificationAdd = (notification: INotificationConfig) => {
    if (this.props.onNotificationAdd) {
      this.props.onNotificationAdd(notification);
    }
  };

  private handleNotificationRemove = (key: string) => {
    if (this.props.onNotificationRemove) {
      this.props.onNotificationRemove(key);
    }
  };

  private handleNotificationClearAll = () => {
    if (this.props.onNotificationClearAll) {
      this.props.onNotificationClearAll();
    }
  };

  /**
   * Get spacing value
   */
  private getSpacingValue = (spacing?: ComponentSize): string => {
    const { theme } = this.props;
    
    switch (spacing) {
      case 'xs':
        return theme.spacing.xs;
      case 'sm':
        return theme.spacing.sm;
      case 'md':
        return theme.spacing.md;
      case 'lg':
        return theme.spacing.lg;
      case 'xl':
        return theme.spacing.xl;
      default:
        return theme.spacing.lg;
    }
  };

  /**
   * Create modal page styles
   */
  private createModalPageStyles = (): string => {
    const { theme, className = '' } = this.props;
    const { config } = this.props;

    return css`
      .modal-page {
        display: flex;
        flex-direction: column;
        min-height: 100vh;
        background-color: ${theme.colors.background.primary};
        color: ${theme.colors.text.primary};
        padding: ${this.getSpacingValue(config.padding)};
        
        /* Header styles */
        .modal-page-header {
          flex-shrink: 0;
          background-color: ${theme.colors.background.secondary};
          border-bottom: 1px solid ${theme.colors.border.light};
          padding: ${theme.spacing.lg} ${theme.spacing.xl};
          
          ${!config.showHeader && css`
            display: none;
          `}
          
          .modal-page-title {
            font-size: ${theme.typography.fontSize['2xl']};
            font-weight: ${theme.typography.fontWeight.bold};
            color: ${theme.colors.text.primary};
            margin-bottom: ${theme.spacing.xs};
          }
          
          .modal-page-subtitle {
            font-size: ${theme.typography.fontSize.base};
            color: ${theme.colors.text.secondary};
          }
        }
        
        /* Main content wrapper */
        .modal-content-wrapper {
          display: flex;
          flex: 1;
          gap: ${theme.spacing.xl};
          overflow: hidden;
          
          ${config.maxWidth && css`
            max-width: ${typeof config.maxWidth === 'number' ? `${config.maxWidth}px` : config.maxWidth};
            margin: 0 auto;
          `}
        }
        
        /* Sidebar styles */
        .modal-page-sidebar {
          flex-shrink: 0;
          width: 280px;
          background-color: ${theme.colors.background.secondary};
          border-right: 1px solid ${theme.colors.border.light};
          overflow-y: auto;
          
          ${!config.showSidebar && css`
            display: none;
          `}
          
          @media (max-width: 768px) {
            width: 100%;
          }
        }
        
        /* Main modal area */
        .modal-main {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: ${theme.spacing.xl};
          
          .empty-state {
            text-align: center;
            color: ${theme.colors.text.secondary};
            
            .empty-state-icon {
              font-size: 4rem;
              margin-bottom: ${theme.spacing.lg};
              opacity: 0.5;
            }
            
            .empty-state-title {
              font-size: ${theme.typography.fontSize.xl};
              font-weight: ${theme.typography.fontWeight.semibold};
              margin-bottom: ${theme.spacing.sm};
            }
            
            .empty-state-description {
              font-size: ${theme.typography.fontSize.base};
              margin-bottom: ${theme.spacing.lg};
            }
          }
        }
        
        /* Footer styles */
        .modal-page-footer {
          flex-shrink: 0;
          background-color: ${theme.colors.background.secondary};
          border-top: 1px solid ${theme.colors.border.light};
          padding: ${theme.spacing.lg} ${theme.spacing.xl};
          
          ${!config.showFooter && css`
            display: none;
          `}
          
          .footer-content {
            display: flex;
            justify-content: space-between;
            align-items: center;
          }
          
          .modal-stats {
            display: flex;
            gap: ${theme.spacing.lg};
            font-size: ${theme.typography.fontSize.sm};
            color: ${theme.colors.text.secondary};
            
            .stat-item {
              display: flex;
              align-items: center;
              gap: ${theme.spacing.sm};
            }
          }
        }
        
        /* Modal controls */
        .modal-controls {
          position: fixed;
          bottom: ${theme.spacing.lg};
          right: ${theme.spacing.lg};
          display: flex;
          gap: ${theme.spacing.sm};
          z-index: ${(config.baseZIndex || 1000) - 10};
          
          .control-button {
            background-color: ${theme.colors.background.primary};
            border: 1px solid ${theme.colors.border.medium};
            border-radius: ${theme.radius.md};
            padding: ${theme.spacing.sm} ${theme.spacing.md};
            font-size: ${theme.typography.fontSize.sm};
            color: ${theme.colors.text.primary};
            cursor: pointer;
            transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
            
            &:hover {
              background-color: ${theme.colors.background.secondary};
              border-color: ${theme.colors.border.dark};
            }
            
            &:disabled {
              opacity: 0.5;
              cursor: not-allowed;
            }
          }
        }
        
        /* Responsive design */
        @media (max-width: 768px) {
          padding: ${theme.spacing.md};
          
          .modal-content-wrapper {
            flex-direction: column;
          }
          
          .modal-page-sidebar {
            width: 100%;
            border-right: none;
            border-bottom: 1px solid ${theme.colors.border.light};
          }
          
          .modal-main {
            padding: ${theme.spacing.md};
          }
          
          .modal-controls {
            bottom: ${theme.spacing.md};
            right: ${theme.spacing.md};
            left: ${theme.spacing.md};
            justify-content: center;
          }
        }
      }
    `;
  };

  public override render(): ReactNode {
    const { 
      config,
      notifications = [],
      size = 'md',
      showNotifications = true,
      maxNotifications = 5,
      className = '', 
      testId 
    } = this.props;

    const hasModals = config.modals.length > 0;

    return (
      <div
        className={cx('modal-page', this.createModalPageStyles(), className)}
        data-testid={testId}
      >
        {/* Header */}
        {config.showHeader && (
          <header className="modal-page-header">
            {config.header || (
              <div>
                {config.title && (
                  <h1 className="modal-page-title">{config.title}</h1>
                )}
                {config.subtitle && (
                  <p className="modal-page-subtitle">{config.subtitle}</p>
                )}
              </div>
            )}
          </header>
        )}

        {/* Main content wrapper */}
        <div className="modal-content-wrapper">
          {/* Sidebar */}
          {config.showSidebar && config.sidebar && (
            <aside className="modal-page-sidebar">
              {config.sidebar}
            </aside>
          )}

          {/* Main modal area */}
          <main className="modal-main">
            {!hasModals && (
              <div className="empty-state">
                <div className="empty-state-icon">📋</div>
                <h2 className="empty-state-title">No Active Modals</h2>
                <p className="empty-state-description">
                  Open a modal to begin working with this page.
                </p>
              </div>
            )}
          </main>
        </div>

        {/* Footer */}
        {config.showFooter && (
          <footer className="modal-page-footer">
            {config.footer || (
              <div className="footer-content">
                <div className="modal-stats">
                  <div className="stat-item">
                    <span>Active Modals:</span>
                    <strong>{config.modals.length}</strong>
                  </div>
                  <div className="stat-item">
                    <span>Max Modals:</span>
                    <strong>{config.maxModals || 3}</strong>
                  </div>
                </div>
                <div>
                  <span>Modal-based Page</span>
                </div>
              </div>
            )}
          </footer>
        )}

        {/* Modal System */}
        <ModalSystem
          modals={config.modals}
          maxModals={config.maxModals}
          stacking={config.stacking}
          baseZIndex={config.baseZIndex}
          onAdd={this.handleModalAdd}
          onRemove={this.handleModalRemove}
          onClearAll={this.handleModalClearAll}
          theme={this.props.theme}
        />

        {/* Modal Controls */}
        {config.showControls && hasModals && (
          <div className="modal-controls">
            <button
              className="control-button"
              onClick={this.handleModalClearAll}
              disabled={config.modals.length === 0}
            >
              Close All
            </button>
          </div>
        )}

        {/* Notification System */}
        {showNotifications && notifications.length > 0 && (
          <NotificationSystem
            notifications={notifications}
            maxNotifications={maxNotifications}
            onAdd={this.handleNotificationAdd}
            onRemove={this.handleNotificationRemove}
            onClearAll={this.handleNotificationClearAll}
            theme={this.props.theme}
          />
        )}
      </div>
    );
  }
}

/**
 * Forward ref wrapper for ModalPage
 */
const ModalPageWithRef = forwardRef<HTMLDivElement, IModalPageProps>(
  (props, ref) => {
    return <ModalPage {...props} ref={ref as any} />;
  }
);

ModalPageWithRef.displayName = 'ModalPage';

export default ModalPageWithRef;
