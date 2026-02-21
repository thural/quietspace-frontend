/** @jsxImportSource @emotion/react */
import { BaseClassComponent, IBaseComponentState } from '../../components/base/BaseClassComponent';
import { ReactNode } from 'react';
import { IPageLayoutProps, IPageLayoutState } from './interfaces/IPageLayout';
import {
  createPageLayoutContainerStyles,
  createHeaderContainerStyles,
  mainContentContainerStyles,
  createContentAreaStyles,
  createSidebarContainerStyles,
  createFooterContainerStyles,
  createMobileOverlayStyles
} from './styles/PageLayout.styles';

/**
 * Extended state interface for PageLayout component
 */
interface IPageLayoutExtendedState extends IPageLayoutState {
  /** Additional state properties if needed */
}

/**
 * Enterprise PageLayout Component
 * 
 * A comprehensive page layout template that provides consistent
 * page structure with header, sidebar, main content, and footer.
 * Built using enterprise BaseClassComponent pattern with proper
 * lifecycle management.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */
export class PageLayout extends BaseClassComponent<IPageLayoutProps, IPageLayoutExtendedState> {
  static displayName = 'PageLayout';

  static defaultProps: Partial<IPageLayoutProps> = {
    variant: 'default',
    showHeader: true,
    showSidebar: false,
    showFooter: true,
    sidebarPosition: 'left',
    sidebarWidth: '280px',
    contentPadding: 'lg',
    fullscreen: false
  };

  protected getInitialState(): Partial<IPageLayoutExtendedState> {
    return {
      isSidebarCollapsed: false,
      isMobileSidebarOpen: false
    };
  }

  protected onMount(): void {
    super.onMount();
    // Add window resize listener for responsive behavior
    window.addEventListener('resize', this.handleWindowResize);
    this.handleWindowResize();
  }

  protected onUnmount(): void {
    super.onUnmount();
    // Remove window resize listener
    window.removeEventListener('resize', this.handleWindowResize);
  }

  private handleWindowResize = (): void => {
    const { isMobileSidebarOpen } = this.state;
    const isMobile = window.innerWidth < 1024; // lg breakpoint

    // Close mobile sidebar when switching to desktop
    if (!isMobile && isMobileSidebarOpen) {
      this.safeSetState({ isMobileSidebarOpen: false });
    }
  };

  private toggleSidebar = (): void => {
    const { isSidebarCollapsed, isMobileSidebarOpen } = this.state;
    const isMobile = window.innerWidth < 1024;

    if (isMobile) {
      this.safeSetState({ isMobileSidebarOpen: !isMobileSidebarOpen });
    } else {
      this.safeSetState({ isSidebarCollapsed: !isSidebarCollapsed });
    }
  };

  private handleMobileSidebarClose = (): void => {
    this.safeSetState({ isMobileSidebarOpen: false });
  };

  private renderHeader = (): ReactNode => {
    const { header, showHeader, variant, theme } = this.props;

    if (!showHeader || !header) return null;

    return (
      <header css={headerContainerStyles(theme, variant)}>
        {header}
      </header>
    );
  };

  private renderSidebar = (): ReactNode => {
    const { sidebar, showSidebar, sidebarPosition = 'left', sidebarWidth = '280px', theme } = this.props;
    const { isSidebarCollapsed } = this.state;

    if (!showSidebar || !sidebar) return null;

    return (
      <aside
        css={sidebarContainerStyles(theme, sidebarPosition, sidebarWidth, isSidebarCollapsed)}
        className="page-sidebar"
      >
        {sidebar}
      </aside>
    );
  };

  private renderMainContent = (): ReactNode => {
    const { children, variant = 'default', showSidebar, contentPadding = 'lg', theme } = this.props;

    if (variant === 'centered') {
      return (
        <main css={contentAreaStyles(theme, contentPadding)} className="main-content">
          {children}
        </main>
      );
    }

    if (variant === 'sidebar' && showSidebar) {
      return (
        <div css={mainContentContainerStyles(theme, variant, showSidebar)} className="main-content-wrapper">
          <main css={contentAreaStyles(theme, contentPadding)} className="main-content">
            {children}
          </main>
        </div>
      );
    }

    return (
      <main css={contentAreaStyles(theme, contentPadding)} className="main-content">
        {children}
      </main>
    );
  };

  private renderFooter = (): ReactNode => {
    const { footer, showFooter, variant, theme } = this.props;

    if (!showFooter || !footer) return null;

    return (
      <footer css={footerContainerStyles(theme, variant)}>
        {footer}
      </footer>
    );
  };

  private renderMobileOverlay = (): ReactNode => {
    const { showSidebar } = this.props;
    const { isMobileSidebarOpen } = this.state;

    if (!showSidebar) return null;

    return (
      <div
        css={mobileOverlayStyles(this.props.theme, isMobileSidebarOpen)}
        onClick={this.handleMobileSidebarClose}
        className="mobile-overlay"
      />
    );
  };

  protected renderContent(): ReactNode {
    const {
      variant = 'default',
      fullscreen = false,
      className,
      testId = 'page-layout',
      theme,
      ...rest
    } = this.props;

    const { isMobileSidebarOpen } = this.state;

    return (
      <div
        css={pageLayoutContainerStyles(theme, variant, fullscreen)}
        className={`${className || ''} ${isMobileSidebarOpen ? 'mobile-sidebar-open' : ''}`}
        data-testid={testId}
        {...rest}
      >
        {this.renderHeader()}

        {variant === 'sidebar' ? (
          <div css={mainContentContainerStyles(theme, variant, true)} className="content-wrapper">
            {this.renderSidebar()}
            {this.renderMainContent()}
          </div>
        ) : (
          <>
            {this.renderSidebar()}
            {this.renderMainContent()}
          </>
        )}

        {this.renderFooter()}
        {this.renderMobileOverlay()}
      </div>
    );
  }

  /**
   * Public API methods
   */
  public toggleSidebarVisibility = (): void => {
    this.toggleSidebar();
  };

  public closeMobileSidebar = (): void => {
    this.handleMobileSidebarClose();
  };

  public getSidebarState = () => {
    return {
      isCollapsed: this.state.isSidebarCollapsed,
      isMobileOpen: this.state.isMobileSidebarOpen
    };
  };
}

export default PageLayout;
