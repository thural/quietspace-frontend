/**
 * Page Layout Template - Complete page layout composed of organisms and molecules
 * 
 * Provides a complete page structure with header, main content, sidebar,
 * and footer areas. Composes organisms like NotificationSystem
 * with molecules and atoms for a comprehensive page layout.
 * 
 * @author QuietSpace UI Library
 * @version 5.0.0 - Atomic Design
 */

import { css, cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { forwardRef, PureComponent, ReactNode } from 'react';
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

  /** Main content area */
  main?: ReactNode;

  /** Footer content */
  footer?: ReactNode;

  /** Layout variant */
  variant?: 'default' | 'sidebar' | 'centered' | 'fluid' | 'minimal';

  /** Show header */
  showHeader?: boolean;

  /** Show sidebar */
  showSidebar?: boolean;

  /** Show footer */
  showFooter?: boolean;

  /** Sidebar position */
  sidebarPosition?: 'left' | 'right';

  /** Layout padding */
  padding?: ComponentSize;

  /** Maximum width */
  maxWidth?: string;

  /** Show backdrop for mobile sidebar */
  showBackdrop?: boolean;

  /** Notification system configuration */
  notifications?: INotificationConfig;
}

/**
 * Page layout props interface
 */
export interface IPageLayoutProps extends BaseComponentProps {
  /** Layout configuration */
  layout?: IPageLayoutConfig;

  /** Current viewport width */
  viewportWidth?: number;

  /** Mobile sidebar open state */
  isMobileSidebarOpen?: boolean;

  /** Callback when mobile sidebar state changes */
  onMobileSidebarChange?: (isOpen: boolean) => void;
}

/**
 * Page layout state interface
 */
interface IPageLayoutState {
  /** Current viewport width */
  viewportWidth: number;

  /** Mobile sidebar open state */
  isMobileSidebarOpen: boolean;

  /** Error state */
  error?: Error;

  /** Error info */
  errorInfo?: any;
}

/**
 * Page Layout Template Component
 * 
 * Enterprise-grade page layout template with comprehensive layout management,
 * responsive design, and accessibility features.
 */
class PageLayout extends PureComponent<IPageLayoutProps, IPageLayoutState> {
  static defaultProps: Partial<IPageLayoutProps> = {
    variant: 'default',
    showHeader: true,
    showSidebar: false,
    showFooter: true,
    sidebarPosition: 'left',
    padding: 'md',
    maxWidth: '1200px',
    showBackdrop: false,
    showNotifications: true,
    maxNotifications: 5,
    notificationPosition: 'top-right'
  };

  private mobileBreakpoint = 768;
  private resizeTimeout?: NodeJS.Timeout;

  constructor(props: IPageLayoutProps) {
    super(props);
    this.state = {
      viewportWidth: typeof window !== 'undefined' ? window.innerWidth : 1200,
      isMobileSidebarOpen: false
    };
  }

  componentDidMount(): void {
    // Add resize listener for responsive behavior
    window.addEventListener('resize', this.handleResize);
    
    // Set initial viewport width
    this.setState({ viewportWidth: window.innerWidth });
  }

  componentWillUnmount(): void {
    // Clean up resize listener
    if (this.resizeTimeout) {
      clearTimeout(this.resizeTimeout);
    }
    window.removeEventListener('resize', this.handleResize);
  }

  /**
   * Handle window resize events
   */
  private handleResize = (): void => {
    if (this.resizeTimeout) {
      clearTimeout(this.resizeTimeout);
    }
    this.resizeTimeout = window.setTimeout(() => {
      const viewportWidth = window.innerWidth;
      this.setState({ viewportWidth });
      
      // Auto-close mobile sidebar when resizing to desktop
      if (viewportWidth > this.mobileBreakpoint && this.state.isMobileSidebarOpen) {
        this.setState({ isMobileSidebarOpen: false });
        this.props.onMobileSidebarChange?.(false);
      }
    }, 150);
  };

  /**
   * Handle mobile sidebar toggle
   */
  private handleMobileSidebarToggle = (): void => {
    const newState = !this.state.isMobileSidebarOpen;
    this.setState({ isMobileSidebarOpen: newState });
    this.props.onMobileSidebarChange?.(newState);
  };

  /**
   * Handle mobile sidebar overlay click
   */
  private handleOverlayClick = (): void => {
    this.setState({ isMobileSidebarOpen: false });
    this.props.onMobileSidebarChange?.(false);
  };

  /**
   * Create page layout styles
   */
  private createPageLayoutStyles = (): string => {
    const { theme } = this.props;
    const { layout, variant = 'default', padding = 'md', maxWidth = '1200px' } = layout || {};

    return css`
      display: flex;
      flex-direction: column;
      min-height: 100vh;
      background-color: ${theme.colors.background.primary};
      color: ${theme.colors.text.primary};
      font-family: ${theme.typography.fontFamily.primary};
      font-size: ${theme.typography.fontSize.md};
      line-height: 1.5;
      position: relative;
      overflow-x: hidden;

      /* Layout variants */
      ${variant === 'centered' && css`
        justify-content: center;
        align-items: center;
      `}

      ${variant === 'fluid' && css`
        max-width: none;
      `}

      ${variant === 'minimal' && css`
        padding: 0;
      `}

      /* Size variations */
      ${padding === 'xs' && css`
        padding: ${theme.spacing.xs};
      `}

      ${padding === 'sm' && css`
        padding: ${theme.spacing.sm};
      `}

      ${padding === 'md' && css`
        padding: ${theme.spacing.md};
      `}

      ${padding === 'lg' && css`
        padding: ${theme.spacing.lg};
      `}

      ${padding === 'xl' && css`
        padding: ${theme.spacing.xl};
      `}

      /* Max width */
      ${maxWidth && css`
        max-width: ${maxWidth};
        margin: 0 auto;
      `}
    `;
  };

  /**
   * Render header section
   */
  private renderHeader = (): ReactNode => {
    const { layout } = this.props;
    const headerConfig = layout?.header as any;

    if (!layout?.showHeader) return null;

    return (
      <header 
        className={cx("page-header", headerConfig?.className)}
        style={{
          height: headerConfig?.height || '64px',
          background: headerConfig?.background || theme.colors.background.secondary,
          boxShadow: headerConfig?.shadow ? theme.shadows.sm : 'none',
          zIndex: headerConfig?.zIndex || 100
        }}
      >
        {headerConfig?.content}
      </header>
    );
  };

  /**
   * Render sidebar section
   */
  private renderSidebar = (): ReactNode => {
    const { layout } = this.props;
    const sidebarConfig = layout?.sidebar as any;

    if (!layout?.showSidebar) return null;

    return (
      <aside className={cx("page-sidebar", sidebarConfig?.className)}>
        {sidebarConfig?.content}
      </aside>
    );
  };

  /**
   * Render footer section
   */
  private renderFooter = (): ReactNode => {
    const { layout } = this.props;
    const footerConfig = layout?.footer as any;

    if (!layout?.showFooter) return null;

    return (
      <footer className={cx("page-footer", footerConfig?.className)}>
        {footerConfig?.content}
      </footer>
    );
  };

  /**
   * Render notification system
   */
  private renderNotifications = (): ReactNode => {
    const { layout, theme } = this.props;
    const { 
      showNotifications = true, 
      notifications = [], 
      position = 'top-right', 
      maxNotifications = 5 
    } = layout || {};

    if (!showNotifications || notifications.length === 0) return null;

    return (
      <NotificationSystem
        notifications={notifications}
        position={position}
        maxNotifications={maxNotifications}
        theme={theme}
      />
    );
  };

  public override render(): ReactNode {
    const { 
      layout, 
      className = '', 
      testId,
      children 
    } = this.props;

    const { theme } = this.props;
    const {
      showHeader = true,
      showSidebar = false,
      showFooter = true,
      sidebarPosition = 'left'
    } = layout || {};

    return (
      <div
        className={cx('page-layout', this.createPageLayoutStyles(), className)}
        data-testid={testId}
      >
        {/* Header */}
        {showHeader && this.renderHeader()}

        {/* Main content wrapper */}
        <div className="page-content-wrapper">
          {/* Sidebar */}
          {showSidebar && this.renderSidebar()}

          {/* Main content */}
          <main className="page-main">
            {children}
          </main>
        </div>

        {/* Footer */}
        {showFooter && this.renderFooter()}

        {/* Mobile sidebar backdrop */}
        <div className="sidebar-backdrop" onClick={this.handleOverlayClick} />

        {/* Notification System */}
        {this.renderNotifications()}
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
