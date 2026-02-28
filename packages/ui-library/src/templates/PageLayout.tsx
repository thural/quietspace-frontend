/**
 * Page Layout Template - Complete page layout composed of organisms and molecules
 * 
 * Provides a complete page structure with header, main content, sidebar,
 * and footer areas. Composes organisms like ModalSystem and NotificationSystem
 * with molecules and atoms for a comprehensive page layout.
 * 
 * @author QuietSpace UI Library
 * @version 5.0.0 - Atomic Design
 */

import { css, cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { forwardRef, PureComponent, ReactNode } from 'react';
import type { IModalConfig } from '../organisms/modal/ModalSystem';
import ModalSystem from '../organisms/modal/ModalSystem';
import type { INotificationConfig } from '../organisms/notification/NotificationSystem';
import NotificationSystem from '../organisms/notification/NotificationSystem';
import type { BaseComponentProps, ComponentSize } from '../utils/types';

/**
 * Page layout configuration interface
 */
export interface IPageLayoutConfig {
  /** Header content */
  header?: ReactNode;

  /** Sidebar content */
  sidebar?: ReactNode;

  /** Main content */
  main: ReactNode;

  /** Footer content */
  footer?: ReactNode;

  /** Whether to show sidebar */
  showSidebar?: boolean;

  /** Sidebar position */
  sidebarPosition?: 'left' | 'right';

  /** Sidebar width */
  sidebarWidth?: string | number;

  /** Whether to show header */
  showHeader?: boolean;

  /** Whether to show footer */
  showFooter?: boolean;

  /** Whether layout is fluid */
  fluid?: boolean;

  /** Maximum width for non-fluid layouts */
  maxWidth?: string | number;

  /** Page padding */
  padding?: ComponentSize;

  /** Whether to show backdrop overlay */
  showBackdrop?: boolean;
}

/**
 * Page layout props interface
 */
export interface IPageLayoutProps extends Omit<BaseComponentProps, 'ref' | 'onClick'> {
  /** Page layout configuration */
  layout: IPageLayoutConfig;

  /** Modal configurations */
  modals?: IModalConfig[];

  /** Notification configurations */
  notifications?: INotificationConfig[];

  /** Component size */
  size?: ComponentSize;

  /** Whether to show global notifications */
  showNotifications?: boolean;

  /** Whether to show global modals */
  showModals?: boolean;

  /** Maximum number of notifications */
  maxNotifications?: number;

  /** Maximum number of modals */
  maxModals?: number;

  /** Base z-index for overlays */
  baseZIndex?: number;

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
 * Page Layout Template - Template for complete page layouts
 */
class PageLayout extends PureComponent<IPageLayoutProps> {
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
   * Create page layout styles
   */
  private createPageLayoutStyles = (): string => {
    const { theme, className = '' } = this.props;
    const { layout } = this.props;

    return css`
      .page-layout {
        display: flex;
        flex-direction: column;
        min-height: 100vh;
        background-color: ${theme.colors.background.primary};
        color: ${theme.colors.text.primary};
        
        /* Header styles */
        .page-header {
          flex-shrink: 0;
          background-color: ${theme.colors.background.secondary};
          border-bottom: 1px solid ${theme.colors.border.light};
          padding: ${theme.spacing.lg} ${theme.spacing.xl};
          z-index: 100;
          
          ${!layout.showHeader && css`
            display: none;
          `}
        }
        
        /* Main content wrapper */
        .page-content-wrapper {
          display: flex;
          flex: 1;
          position: relative;
          overflow: hidden;
        }
        
        /* Sidebar styles */
        .page-sidebar {
          flex-shrink: 0;
          background-color: ${theme.colors.background.secondary};
          border-right: 1px solid ${theme.colors.border.light};
          overflow-y: auto;
          transition: all ${theme.animation.duration.normal} ${theme.animation.easing.ease};
          
          ${layout.sidebarPosition === 'right' && css`
            border-right: none;
            border-left: 1px solid ${theme.colors.border.light};
            order: 2;
          `}
          
          ${!layout.showSidebar && css`
            display: none;
          `}
          
          ${layout.sidebarWidth && css`
            width: ${typeof layout.sidebarWidth === 'number' ? `${layout.sidebarWidth}px` : layout.sidebarWidth};
          `}
        }
        
        /* Main content area */
        .page-main {
          flex: 1;
          display: flex;
          flex-direction: column;
          overflow-y: auto;
          padding: ${this.getPaddingValue()};
          
          ${layout.fluid && css`
            max-width: none;
          `}
          
          ${!layout.fluid && css`
            max-width: ${layout.maxWidth || '1200px'};
            margin: 0 auto;
          `}
        }
        
        /* Footer styles */
        .page-footer {
          flex-shrink: 0;
          background-color: ${theme.colors.background.secondary};
          border-top: 1px solid ${theme.colors.border.light};
          padding: ${theme.spacing.lg} ${theme.spacing.xl};
          
          ${!layout.showFooter && css`
            display: none;
          `}
        }
        
        /* Responsive design */
        @media (max-width: 768px) {
          .page-header {
            padding: ${theme.spacing.md} ${theme.spacing.lg};
          }
          
          .page-sidebar {
            position: fixed;
            top: 0;
            left: 0;
            height: 100vh;
            z-index: 999;
            transform: translateX(-100%);
            
            ${layout.showSidebar && css`
              transform: translateX(0);
            `}
            
            ${layout.sidebarPosition === 'right' && css`
              left: auto;
              right: 0;
              transform: translateX(100%);
              
              ${layout.showSidebar && css`
                transform: translateX(0);
              `}
            `}
          }
          
          .page-main {
            padding: ${theme.spacing.md} ${theme.spacing.lg};
          }
          
          .page-footer {
            padding: ${theme.spacing.md} ${theme.spacing.lg};
          }
        }
        
        /* Backdrop overlay for mobile sidebar */
        .sidebar-backdrop {
          display: none;
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-color: ${theme.colors.neutral[900]}60;
          z-index: 998;
          
          @media (max-width: 768px) {
            ${layout.showSidebar && css`
              display: block;
            `}
          }
        }
      }
    `;
  };

  /**
   * Get padding value based on size prop
   */
  private getPaddingValue = (): string => {
    const { layout, theme } = this.props;
    const padding = layout.padding || 'lg';

    switch (padding) {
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

  public override render(): ReactNode {
    const {
      layout,
      modals = [],
      notifications = [],
      size = 'md',
      showNotifications = true,
      showModals = true,
      maxNotifications = 5,
      maxModals = 3,
      baseZIndex = 1000,
      className = '',
      testId
    } = this.props;

    return (
      <div
        className={cx('page-layout', this.createPageLayoutStyles(), className)}
        data-testid={testId}
      >
        {/* Header */}
        {layout.showHeader && (
          <header className="page-header">
            {layout.header}
          </header>
        )}

        {/* Main content wrapper */}
        <div className="page-content-wrapper">
          {/* Sidebar */}
          {layout.showSidebar && (
            <aside className="page-sidebar">
              {layout.sidebar}
            </aside>
          )}

          {/* Main content */}
          <main className="page-main">
            {layout.main}
          </main>
        </div>

        {/* Footer */}
        {layout.showFooter && (
          <footer className="page-footer">
            {layout.footer}
          </footer>
        )}

        {/* Mobile sidebar backdrop */}
        <div className="sidebar-backdrop" />

        {/* Modal System */}
        {showModals && modals.length > 0 && (
          <ModalSystem
            modals={modals}
            maxModals={maxModals}
            baseZIndex={baseZIndex}
            onAdd={this.handleModalAdd}
            onRemove={this.handleModalRemove}
            onClearAll={this.handleModalClearAll}
            theme={this.props.theme}
          />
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
 * Forward ref wrapper for PageLayout
 */
const PageLayoutWithRef = forwardRef<HTMLDivElement, IPageLayoutProps>(
  (props, ref) => {
    return <PageLayout {...props} ref={ref as any} />;
  }
);

PageLayoutWithRef.displayName = 'PageLayout';

export default PageLayoutWithRef;
