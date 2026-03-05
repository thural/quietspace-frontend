/**
 * Modal Page Template - Modal-based page template with ModalSystem organism
 * 
 * Provides a modal-based page layout where the main content is displayed
 * within modals. Composes ModalSystem organism with advanced modal
 * management and page-level controls.
 * Refactored to use Container, Text, Button, Image, and StatusIndicator atoms for better
 * separation of concerns and reusability.
 * 
 * @author QuietSpace UI Library
 * @version 6.0.0 - Enhanced Atomic Design
 */

import { css, cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { forwardRef, PureComponent, ReactNode } from 'react';
import type { INotificationConfig } from '../organisms/notification/NotificationSystem';
import NotificationSystem from '../organisms/notification/NotificationSystem';
import type { BaseComponentProps, ComponentSize } from '../utils/types';
// Import atoms for atomic composition
import Container from '../atoms/Container';
import Text from '../atoms/Text';
// Import stat molecules for enhanced statistics display
import StatItem from '../molecules/stat/StatItem';
import type { StatItemVariant } from '../molecules/stat/StatItem/interfaces';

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
  notifications?: INotificationConfig[];

  /** Whether to show sidebar */
  showSidebar?: boolean;

  /** Whether to show header */
  showHeader?: boolean;

  /** Whether to show footer */
  showFooter?: boolean;

  /** Whether to show modal controls */
  showControls?: boolean;

  /** Whether to show notification queue indicator */
  showQueueIndicator?: boolean;

  /** Whether to show statistics section */
  showStats?: boolean;

  /** Statistics to display */
  stats?: Array<{
    label: string;
    value: number | string;
    icon?: string;
    variant?: StatItemVariant;
  }>;

  /** Notification position */
  notificationPosition?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';

  /** Maximum number of notifications */
  maxNotifications?: number;

  /** Page padding */
  padding?: ComponentSize;

  /** Base z-index for the modal */
  baseZIndex?: number;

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
  onModalAdd?: (modal: IModalPageConfig) => void;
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
      notifications = config.notifications || [],
      size = 'md',
      showNotifications = true,
      className = '',
      testId
    } = this.props;

    const hasNotifications = notifications.length > 0;

    return (
      <Container
        variant="default"
        className={cx('modal-page', this.createModalPageStyles(), className)}
        testId={testId}
      >
        {/* Header */}
        {config.showHeader && (
          <Container variant="default" as="header" className="modal-page-header">
            {config.header || (
              <Container variant="default">
                {config.title && (
                  <Text variant="h1" className="modal-page-title">{config.title}</Text>
                )}
                {config.subtitle && (
                  <Text variant="body1" className="modal-page-subtitle">{config.subtitle}</Text>
                )}
              </Container>
            )}
          </Container>
        )}

        {/* Statistics Section */}
        {config.showStats && config.stats && config.stats.length > 0 && (
          <Container variant="default" className="modal-stats">
            {config.stats.map((stat, index) => (
              <StatItem
                key={index}
                theme={this.props.theme}
                label={stat.label}
                value={stat.value}
                icon={stat.icon}
                variant={stat.variant || 'compact'}
              />
            ))}
          </Container>
        )}

        {/* Main content wrapper */}
        <Container variant="default" className="modal-content-wrapper">
          {/* Sidebar */}
          {config.showSidebar && config.sidebar && (
            <Container variant="default" as="aside" className="modal-page-sidebar">
              {config.sidebar}
            </Container>
          )}

          {/* Main modal area */}
          <Container variant="default" as="main" className="modal-main">
            {!hasNotifications && (
              <Container variant="default" className="empty-state">
                <Container variant="default" className="empty-state-icon">
                  <Text variant="h1">📋</Text>
                </Container>
                <Text variant="h2" className="empty-state-title">No Active Notifications</Text>
                <Text variant="body1" className="empty-state-description">
                  Open a notification to begin working with this page.
                </Text>
              </Container>
            )}
          </Container>
        </Container>

        {/* Notification System */}
        {showNotifications && hasNotifications && (
          <NotificationSystem
            notifications={notifications}
            position={config.notificationPosition || 'top-right'}
            maxNotifications={config.maxNotifications || 5}
            theme={this.props.theme}
          />
        )}

        {/* Footer */}
        {config.showFooter && (
          <Container variant="default" as="footer" className="modal-page-footer">
            {config.footer || (
              <Container variant="default" className="footer-content">
                <Container variant="default">
                  <Text variant="body2">Notification-based Page</Text>
                </Container>
              </Container>
            )}
          </Container>
        )}
      </Container>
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
