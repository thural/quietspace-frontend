/**
 * PageLayout Organism - Enterprise page layout component
 *
 * Advanced page layout with molecular composition using existing layout components.
 * Provides comprehensive page structure with header, sidebar, main content, and footer.
 * Supports responsive design, collapsible sidebar, and accessibility features.
 *
 * @author QuietSpace UI Library
 * @version 5.0.0 - Atomic Design Organism
 */

import React, { PureComponent, ReactNode } from 'react';
import { css, cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { BaseComponentProps, ComponentSize } from '../../utils/types';
import { getSpacing, getColor, getTypography, getRadius, getTransition } from '../../utils/utils';
import type { IPageLayoutProps, IPageLayoutState, IPageLayoutHeader, IPageLayoutSidebar, IPageLayoutFooter } from './interfaces/IPageLayout';

/**
 * PageLayout Organism Component
 */
class PageLayout extends PureComponent<IPageLayoutProps, IPageLayoutState> {
  private resizeTimeout?: number;
  private mobileBreakpoint: number;

  constructor(props: IPageLayoutProps) {
    super(props);

    this.mobileBreakpoint = props.mobileBreakpoint || 768;

    this.state = {
      isSidebarCollapsed: props.defaultSidebarCollapsed || false,
      isMobileSidebarOpen: false,
      mounted: false,
      viewportWidth: typeof window !== 'undefined' ? window.innerWidth : 1200,
      error: null,
      errorInfo: null
    };
  }

  /**
   * Get theme tokens
   */
  private getTheme = (): ThemeTokens => {
    return this.props.theme || {} as ThemeTokens;
  };

  /**
   * Get container styles
   */
  private getContainerStyles = (): string => {
    const theme = this.getTheme();
    const { variant = 'default', fullscreen = false, className = '' } = this.props;
    const { isSidebarCollapsed, isMobileSidebarOpen } = this.state;

    const variantStyles = {
      default: {
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100vh',
        background: theme.colors.background.primary
      },
      sidebar: {
        display: 'flex',
        flexDirection: 'row',
        minHeight: '100vh',
        background: theme.colors.background.primary
      },
      centered: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        background: theme.colors.background.primary,
        padding: theme.spacing.xl
      },
      fluid: {
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100vh',
        background: theme.colors.background.primary,
        width: '100%'
      },
      minimal: {
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100vh',
        background: theme.colors.background.primary
      }
    };

    const currentVariant = variantStyles[variant] || variantStyles.default;

    return css`
      ${currentVariant.display} {
        ${Object.entries(currentVariant).map(([key, value]) => {
      if (key === 'display') return '';
      const cssKey = key.replace(/([A-Z])/g, '-$1').toLowerCase();
      return `${cssKey}: ${value};`;
    }).join('\n')}
      }
      
      ${fullscreen ? `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        z-index: 1000;
        overflow: hidden;
      ` : ''}
      
      .header-container {
        position: relative;
        z-index: 100;
        background: ${theme.colors.background.secondary};
        border-bottom: 1px solid ${theme.colors.border.medium};
        transition: ${getTransition(theme, 'normal')};
      }
      
      .main-layout {
        display: flex;
        flex: 1;
        overflow: hidden;
        position: relative;
      }
      
      .sidebar-container {
        position: relative;
        background: ${theme.colors.background.secondary};
        border-right: 1px solid ${theme.colors.border.medium};
        transition: ${getTransition(theme, 'normal')};
        overflow-y: auto;
        overflow-x: hidden;
        
        ${this.props.showSidebar && this.props.sidebarPosition === 'left' ? `
          width: ${isSidebarCollapsed ? '60px' : (this.props.sidebarWidth || '280px')};
          flex-shrink: 0;
        ` : ''}
        
        ${this.props.showSidebar && this.props.sidebarPosition === 'right' ? `
          width: ${isSidebarCollapsed ? '60px' : (this.props.sidebarWidth || '280px')};
          flex-shrink: 0;
          order: 2;
        ` : ''}
      }
      
      .content-container {
        flex: 1;
        display: flex;
        flex-direction: 'column';
        overflow: hidden;
        background: ${theme.colors.background.primary};
      }
      
      .content-area {
        flex: 1;
        overflow-y: auto;
        overflow-x: hidden;
        padding: ${this.getContentPadding()};
      }
      
      .footer-container {
        position: relative;
        background: ${theme.colors.background.secondary};
        border-top: 1px solid ${theme.colors.border.medium};
        transition: ${getTransition(theme, 'normal')};
      }
      
      .mobile-overlay {
        display: none;
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: ${theme.colors.background.overlay};
        z-index: 99;
        opacity: 0;
        transition: ${getTransition(theme, 'fast')};
      }
      
      @media (max-width: ${this.mobileBreakpoint}px) {
        .main-layout {
          flex-direction: column;
        }
        
        .sidebar-container {
          position: fixed;
          top: 0;
          ${this.props.sidebarPosition === 'left' ? 'left: 0;' : 'right: 0;'}
          bottom: 0;
          width: ${this.props.sidebarWidth || '280px'};
          z-index: 101;
          transform: ${isMobileSidebarOpen ? 'translateX(0)' :
        (this.props.sidebarPosition === 'left' ? 'translateX(-100%)' : 'translateX(100%)')};
          transition: ${getTransition(theme, 'normal')};
        }
        
        .content-container {
          width: 100%;
        }
        
        .mobile-overlay {
          display: ${isMobileSidebarOpen ? 'block' : 'none'};
          opacity: ${isMobileSidebarOpen ? 1 : 0};
        }
      }
      
      ${className || ''}
    `;
  };

  /**
   * Get content padding based on prop
   */
  private getContentPadding = (): string => {
    const theme = this.getTheme();
    const { contentPadding = 'lg' } = this.props;

    const paddingMap = {
      xs: theme.spacing.xs,
      sm: theme.spacing.sm,
      md: theme.spacing.md,
      lg: theme.spacing.lg,
      xl: theme.spacing.xl
    };

    return paddingMap[contentPadding as keyof typeof paddingMap] || contentPadding;
  };

  /**
   * Handle window resize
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
   * Toggle sidebar collapse
   */
  private toggleSidebar = (): void => {
    const newCollapsed = !this.state.isSidebarCollapsed;
    this.setState({ isSidebarCollapsed: newCollapsed });
    this.props.onSidebarToggle?.(newCollapsed);
  };

  /**
   * Toggle mobile sidebar
   */
  private toggleMobileSidebar = (open?: boolean): void => {
    const newOpen = open !== undefined ? open : !this.state.isMobileSidebarOpen;
    this.setState({ isMobileSidebarOpen: newOpen });
    this.props.onMobileSidebarChange?.(newOpen);
  };

  /**
   * Handle mobile overlay click
   */
  private handleOverlayClick = (): void => {
    this.toggleMobileSidebar(false);
  };

  /**
   * Handle component error
   */
  override componentDidCatch = (error: Error, errorInfo: any): void => {
    this.setState({
      error,
      errorInfo
    });
  };

  /**
   * Setup event listeners
   */
  componentDidMount(): void {
    this.setState({ mounted: true });
    window.addEventListener('resize', this.handleResize);
  }

  /**
   * Cleanup event listeners
   */
  componentWillUnmount(): void {
    this.setState({ mounted: false });
    window.removeEventListener('resize', this.handleResize);
    if (this.resizeTimeout) {
      clearTimeout(this.resizeTimeout);
    }
  }

  /**
   * Render header
   */
  private renderHeader = (): ReactNode => {
    const { header, showHeader = true } = this.props;
    const { viewportWidth } = this.state;
    const isMobile = viewportWidth <= this.mobileBreakpoint;

    if (!showHeader || !header) return null;

    // If header is a ReactNode, render it directly
    if (React.isValidElement(header)) {
      return (
        <header className="header-container">
          {header}
        </header>
      );
    }

    // If header is a configuration object
    const headerConfig = header as IPageLayoutHeader;
    const theme = this.getTheme();

    return (
      <header
        className={cx(
          "header-container",
          headerConfig.className
        )}
        style={{
          height: headerConfig.height || '64px',
          background: headerConfig.background || theme.colors.background.secondary,
          boxShadow: headerConfig.shadow ? theme.shadows.sm : 'none',
          zIndex: headerConfig.zIndex || 100
        }}
      >
        {headerConfig.content}
      </header>
    );
  };

  /**
   * Render sidebar
   */
  private renderSidebar = (): ReactNode => {
    const { sidebar, showSidebar = false, sidebarPosition = 'left', collapsibleSidebar = true } = this.props;
    const { isSidebarCollapsed, isMobileSidebarOpen, viewportWidth } = this.state;
    const isMobile = viewportWidth <= this.mobileBreakpoint;

    if (!showSidebar || !sidebar) return null;

    // If sidebar is a ReactNode, render it directly
    if (React.isValidElement(sidebar)) {
      return (
        <aside className="sidebar-container">
          {sidebar}
        </aside>
      );
    }

    // If sidebar is a configuration object
    const sidebarConfig = sidebar as IPageLayoutSidebar;
    const theme = this.getTheme();

    return (
      <aside
        className={cx(
          "sidebar-container",
          sidebarConfig.className
        )}
        style={{
          width: isMobile ? (sidebarConfig.width || '280px') :
            (isSidebarCollapsed ? '60px' : (sidebarConfig.width || '280px')),
          background: sidebarConfig.background || theme.colors.background.secondary,
          boxShadow: sidebarConfig.shadow ? theme.shadows.md : 'none',
          zIndex: sidebarConfig.zIndex || 101
        }}
      >
        {sidebarConfig.content}
      </aside>
    );
  };

  /**
   * Render footer
   */
  private renderFooter = (): ReactNode => {
    const { footer, showFooter = true } = this.props;

    if (!showFooter || !footer) return null;

    // If footer is a ReactNode, render it directly
    if (React.isValidElement(footer)) {
      return (
        <footer className="footer-container">
          {footer}
        </footer>
      );
    }

    // If footer is a configuration object
    const footerConfig = footer as IPageLayoutFooter;
    const theme = this.getTheme();

    return (
      <footer
        className={cx(
          "footer-container",
          footerConfig.className
        )}
        style={{
          height: footerConfig.height || 'auto',
          background: footerConfig.background || theme.colors.background.secondary,
          boxShadow: footerConfig.shadow ? theme.shadows.sm : 'none',
          zIndex: footerConfig.zIndex || 100
        }}
      >
        {footerConfig.content}
      </footer>
    );
  };

  /**
   * Render error state
   */
  private renderError = (): ReactNode => {
    const { error } = this.state;
    if (!error) return null;

    return (
      <div style={{
        padding: '2rem',
        textAlign: 'center',
        color: 'red'
      }}>
        <h3>Something went wrong</h3>
        <p>{error.message}</p>
      </div>
    );
  };

  /**
   * Main render method
   */
  override render(): ReactNode {
    const {
      children,
      variant = 'default',
      className = '',
      testId,
      mobileOverlay = true
    } = this.props;

    const { isMobileSidebarOpen } = this.state;

    if (this.state.error) {
      return this.renderError();
    }

    return (
      <div
        className={cx('page-layout-container', this.getContainerStyles(), className)}
        data-testid={testId}
      >
        {this.renderHeader()}

        <div className="main-layout">
          {this.renderSidebar()}

          <div className="content-container">
            <main className="content-area">
              {children}
            </main>
            {this.renderFooter()}
          </div>
        </div>

        {mobileOverlay && (
          <div
            className="mobile-overlay"
            onClick={this.handleOverlayClick}
            style={{ display: isMobileSidebarOpen ? 'block' : 'none' }}
          />
        )}
      </div>
    );
  }
}

export default PageLayout;
