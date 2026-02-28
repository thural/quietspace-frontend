/**
 * Dashboard Layout Template - Dashboard template with multiple organisms and data visualization
 * 
 * Provides a comprehensive dashboard layout with widgets, charts, statistics,
 * and data visualization components. Composes multiple organisms with
 * advanced layout patterns and responsive design.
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
 * Dashboard widget configuration interface
 */
export interface IDashboardWidget {
  /** Widget unique identifier */
  id: string;
  
  /** Widget title */
  title?: ReactNode;
  
  /** Widget content */
  content: ReactNode;
  
  /** Widget size */
  size?: 'small' | 'medium' | 'large' | 'wide' | 'tall' | 'full';
  
  /** Widget position */
  position?: { x: number; y: number; width: number; height: number };
  
  /** Whether widget can be resized */
  resizable?: boolean;
  
  /** Whether widget can be dragged */
  draggable?: boolean;
  
  /** Whether widget is collapsible */
  collapsible?: boolean;
  
  /** Widget loading state */
  loading?: boolean;
  
  /** Widget error state */
  error?: string;
  
  /** Widget actions */
  actions?: ReactNode;
}

/**
 * Dashboard layout configuration interface
 */
export interface IDashboardLayoutConfig {
  /** Dashboard title */
  title?: ReactNode;
  
  /** Dashboard subtitle */
  subtitle?: ReactNode;
  
  /** Header content */
  header?: ReactNode;
  
  /** Sidebar content */
  sidebar?: ReactNode;
  
  /** Dashboard widgets */
  widgets: IDashboardWidget[];
  
  /** Footer content */
  footer?: ReactNode;
  
  /** Layout style */
  layout?: 'grid' | 'masonry' | 'flex' | 'custom';
  
  /** Grid columns */
  gridColumns?: number;
  
  /** Grid gap */
  gridGap?: ComponentSize;
  
  /** Whether to show sidebar */
  showSidebar?: boolean;
  
  /** Whether to show header */
  showHeader?: boolean;
  
  /** Whether to show footer */
  showFooter?: boolean;
  
  /** Whether widgets are draggable */
  draggableWidgets?: boolean;
  
  /** Whether widgets are resizable */
  resizableWidgets?: boolean;
  
  /** Dashboard padding */
  padding?: ComponentSize;
  
  /** Maximum width */
  maxWidth?: string | number;
}

/**
 * Dashboard layout props interface
 */
export interface IDashboardLayoutProps extends Omit<BaseComponentProps, 'ref' | 'onClick'> {
  /** Dashboard layout configuration */
  config: IDashboardLayoutConfig;
  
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
  
  /** Widget handlers */
  onWidgetResize?: (widgetId: string, size: { width: number; height: number }) => void;
  onWidgetMove?: (widgetId: string, position: { x: number; y: number }) => void;
  onWidgetCollapse?: (widgetId: string, collapsed: boolean) => void;
  onWidgetRemove?: (widgetId: string) => void;
  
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
 * Dashboard Layout Template - Template for dashboard pages
 */
class DashboardLayout extends PureComponent<IDashboardLayoutProps> {
  /**
   * Handle widget events
   */
  private handleWidgetResize = (widgetId: string, size: { width: number; height: number }) => {
    if (this.props.onWidgetResize) {
      this.props.onWidgetResize(widgetId, size);
    }
  };

  private handleWidgetMove = (widgetId: string, position: { x: number; y: number }) => {
    if (this.props.onWidgetMove) {
      this.props.onWidgetMove(widgetId, position);
    }
  };

  private handleWidgetCollapse = (widgetId: string, collapsed: boolean) => {
    if (this.props.onWidgetCollapse) {
      this.props.onWidgetCollapse(widgetId, collapsed);
    }
  };

  private handleWidgetRemove = (widgetId: string) => {
    if (this.props.onWidgetRemove) {
      this.props.onWidgetRemove(widgetId);
    }
  };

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
   * Get widget size classes
   */
  private getWidgetSizeClass = (size?: string): string => {
    switch (size) {
      case 'small':
        return 'widget-small';
      case 'medium':
        return 'widget-medium';
      case 'large':
        return 'widget-large';
      case 'wide':
        return 'widget-wide';
      case 'tall':
        return 'widget-tall';
      case 'full':
        return 'widget-full';
      default:
        return 'widget-medium';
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
        return theme.spacing.md;
    }
  };

  /**
   * Create dashboard layout styles
   */
  private createDashboardLayoutStyles = (): string => {
    const { theme, className = '' } = this.props;
    const { config } = this.props;

    return css`
      .dashboard-layout {
        display: flex;
        flex-direction: column;
        min-height: 100vh;
        background-color: ${theme.colors.background.primary};
        color: ${theme.colors.text.primary};
        padding: ${this.getSpacingValue(config.padding)};
        
        /* Header styles */
        .dashboard-header {
          flex-shrink: 0;
          background-color: ${theme.colors.background.secondary};
          border-bottom: 1px solid ${theme.colors.border.light};
          padding: ${theme.spacing.lg} ${theme.spacing.xl};
          
          ${!config.showHeader && css`
            display: none;
          `}
          
          .dashboard-title {
            font-size: ${theme.typography.fontSize['2xl']};
            font-weight: ${theme.typography.fontWeight.bold};
            color: ${theme.colors.text.primary};
            margin-bottom: ${theme.spacing.xs};
          }
          
          .dashboard-subtitle {
            font-size: ${theme.typography.fontSize.base};
            color: ${theme.colors.text.secondary};
          }
        }
        
        /* Main content wrapper */
        .dashboard-content-wrapper {
          display: flex;
          flex: 1;
          gap: ${this.getSpacingValue(config.gridGap)};
          overflow: hidden;
        }
        
        /* Sidebar styles */
        .dashboard-sidebar {
          flex-shrink: 0;
          width: 280px;
          background-color: ${theme.colors.background.secondary};
          border-right: 1px solid ${theme.colors.border.light};
          overflow-y: auto;
          
          ${!config.showSidebar && css`
            display: none;
          `}
        }
        
        /* Main dashboard area */
        .dashboard-main {
          flex: 1;
          display: flex;
          flex-direction: column;
          overflow: hidden;
          
          ${config.maxWidth && css`
            max-width: ${typeof config.maxWidth === 'number' ? `${config.maxWidth}px` : config.maxWidth};
            margin: 0 auto;
          `}
        }
        
        /* Widget container */
        .widget-container {
          flex: 1;
          overflow-y: auto;
          
          ${config.layout === 'grid' && css`
            display: grid;
            grid-template-columns: repeat(${config.gridColumns || 12}, 1fr);
            gap: ${this.getSpacingValue(config.gridGap)};
            padding: ${theme.spacing.lg};
          `}
          
          ${config.layout === 'masonry' && css`
            column-count: ${config.gridColumns || 3};
            column-gap: ${this.getSpacingValue(config.gridGap)};
            padding: ${theme.spacing.lg};
            
            @media (max-width: 1024px) {
              column-count: 2;
            }
            
            @media (max-width: 768px) {
              column-count: 1;
            }
          `}
          
          ${config.layout === 'flex' && css`
            display: flex;
            flex-wrap: wrap;
            gap: ${this.getSpacingValue(config.gridGap)};
            padding: ${theme.spacing.lg};
          `}
        }
        
        /* Widget styles */
        .dashboard-widget {
          background-color: ${theme.colors.background.secondary};
          border: 1px solid ${theme.colors.border.light};
          border-radius: ${theme.radius.lg};
          padding: ${theme.spacing.lg};
          box-shadow: ${theme.shadows.sm};
          transition: all ${theme.animation.duration.normal} ${theme.animation.easing.ease};
          
          &:hover {
            box-shadow: ${theme.shadows.md};
            border-color: ${theme.colors.border.medium};
          }
          
          .widget-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin-bottom: ${theme.spacing.md};
            
            .widget-title {
              font-size: ${theme.typography.fontSize.lg};
              font-weight: ${theme.typography.fontWeight.semibold};
              color: ${theme.colors.text.primary};
            }
            
            .widget-actions {
              display: flex;
              gap: ${theme.spacing.sm};
            }
          }
          
          .widget-content {
            min-height: 120px;
            
            .widget-loading {
              display: flex;
              align-items: center;
              justify-content: center;
              height: 120px;
              color: ${theme.colors.text.secondary};
            }
            
            .widget-error {
              display: flex;
              align-items: center;
              justify-content: center;
              height: 120px;
              color: ${theme.colors.error[600]};
              font-size: ${theme.typography.fontSize.sm};
            }
          }
          
          /* Widget size variants */
          &.widget-small {
            grid-column: span 3;
          }
          
          &.widget-medium {
            grid-column: span 4;
          }
          
          &.widget-large {
            grid-column: span 6;
          }
          
          &.widget-wide {
            grid-column: span 8;
          }
          
          &.widget-tall {
            grid-row: span 2;
          }
          
          &.widget-full {
            grid-column: span 12;
          }
          
          /* Masonry layout */
          ${config.layout === 'masonry' && css`
            break-inside: avoid;
            margin-bottom: ${this.getSpacingValue(config.gridGap)};
          `}
          
          /* Flex layout */
          ${config.layout === 'flex' && css`
            flex: 1 1 calc(${100 / (config.gridColumns || 3)}% - ${this.getSpacingValue(config.gridGap)});
            min-width: 300px;
          `}
        }
        
        /* Footer styles */
        .dashboard-footer {
          flex-shrink: 0;
          background-color: ${theme.colors.background.secondary};
          border-top: 1px solid ${theme.colors.border.light};
          padding: ${theme.spacing.lg} ${theme.spacing.xl};
          
          ${!config.showFooter && css`
            display: none;
          `}
        }
        
        /* Responsive design */
        @media (max-width: 768px) {
          padding: ${theme.spacing.md};
          
          .dashboard-content-wrapper {
            flex-direction: column;
          }
          
          .dashboard-sidebar {
            width: 100%;
            border-right: none;
            border-bottom: 1px solid ${theme.colors.border.light};
          }
          
          .widget-container {
            grid-template-columns: 1fr !important;
            column-count: 1 !important;
          }
          
          .dashboard-widget {
            &.widget-small,
            &.widget-medium,
            &.widget-large,
            &.widget-wide,
            &.widget-tall,
            &.widget-full {
              grid-column: span 1;
              grid-row: span 1;
            }
          }
        }
      }
    `;
  };

  public override render(): ReactNode {
    const { 
      config,
      modals = [],
      notifications = [],
      size = 'md',
      showNotifications = true,
      showModals = true,
      maxNotifications = 5,
      maxModals = 3,
      className = '', 
      testId 
    } = this.props;

    return (
      <div
        className={cx('dashboard-layout', this.createDashboardLayoutStyles(), className)}
        data-testid={testId}
      >
        {/* Header */}
        {config.showHeader && (
          <header className="dashboard-header">
            {config.header || (
              <div>
                {config.title && (
                  <h1 className="dashboard-title">{config.title}</h1>
                )}
                {config.subtitle && (
                  <p className="dashboard-subtitle">{config.subtitle}</p>
                )}
              </div>
            )}
          </header>
        )}

        {/* Main content wrapper */}
        <div className="dashboard-content-wrapper">
          {/* Sidebar */}
          {config.showSidebar && config.sidebar && (
            <aside className="dashboard-sidebar">
              {config.sidebar}
            </aside>
          )}

          {/* Main dashboard area */}
          <main className="dashboard-main">
            {/* Widget container */}
            <div className="widget-container">
              {config.widgets.map((widget) => (
                <div
                  key={widget.id}
                  className={cx(
                    'dashboard-widget',
                    this.getWidgetSizeClass(widget.size)
                  )}
                >
                  {/* Widget header */}
                  {(widget.title || widget.actions) && (
                    <div className="widget-header">
                      {widget.title && (
                        <h3 className="widget-title">{widget.title}</h3>
                      )}
                      {widget.actions && (
                        <div className="widget-actions">
                          {widget.actions}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Widget content */}
                  <div className="widget-content">
                    {widget.loading ? (
                      <div className="widget-loading">Loading...</div>
                    ) : widget.error ? (
                      <div className="widget-error">{widget.error}</div>
                    ) : (
                      widget.content
                    )}
                  </div>
                </div>
              ))}
            </div>
          </main>
        </div>

        {/* Footer */}
        {config.showFooter && config.footer && (
          <footer className="dashboard-footer">
            {config.footer}
          </footer>
        )}

        {/* Modal System */}
        {showModals && modals.length > 0 && (
          <ModalSystem
            modals={modals}
            maxModals={maxModals}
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
 * Forward ref wrapper for DashboardLayout
 */
const DashboardLayoutWithRef = forwardRef<HTMLDivElement, IDashboardLayoutProps>(
  (props, ref) => {
    return <DashboardLayout {...props} ref={ref as any} />;
  }
);

DashboardLayoutWithRef.displayName = 'DashboardLayout';

export default DashboardLayoutWithRef;
