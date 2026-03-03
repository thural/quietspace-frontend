
import { cx } from '@emotion/css';
import { BaseClassComponent, IBaseComponentState } from '../../components/base/BaseClassComponent';
import { ReactNode } from 'react';
import { IPageLayoutProps, IPageLayoutState } from './interfaces/IPageLayout';
import {
  createPageLayoutContainerStyles,
  createHeaderContainerStyles,
  mainContentContainerStyles,
  contentAreaStyles,
  sidebarContainerStyles,
  footerContainerStyles,
  mobileOverlayStyles
} from './styles/PageLayout.styles';
// Import atoms for atomic composition
import Button from '../../atoms/Button';
import Text from '../../atoms/Text';
import Container from '../../atoms/Container';
import Image from '../../atoms/Image';
import StatusIndicator from '../../atoms/StatusIndicator';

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
 * Refactored to use Container, Text, Button, Image, and StatusIndicator atoms for better
 * separation of concerns and reusability.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0 - Enhanced Atomic Design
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
    const { header, showHeader, variant, theme, className } = this.props;

    if (!showHeader || !header) return null;

    return (
      <Container
        variant="default"
        as="header"
        className={cx(createHeaderContainerStyles(theme, variant), className)}
      >
        {header}
      </Container>
    );
  };

  private renderSidebar = (): ReactNode => {
    const { sidebar, showSidebar, sidebarPosition = 'left', sidebarWidth = '280px', theme } = this.props;
    const { isSidebarCollapsed } = this.state;

    if (!showSidebar || !sidebar) return null;

    return (
      <Container
        variant="default"
        className={cx(sidebarContainerStyles(theme, sidebarPosition, sidebarWidth, isSidebarCollapsed), "page-sidebar")}
        as="aside"
      >
        {sidebar}
      </Container>
    );
  };

  private renderMainContent = (): ReactNode => {
    const { children, variant = 'default', showSidebar, contentPadding = 'lg', theme } = this.props;

    if (variant === 'centered') {
      return (
        <Container
          variant="default"
          className={cx(contentAreaStyles(theme, contentPadding), "main-content")}
          as="main"
        >
          {children}
        </Container>
      );
    }

    if (variant === 'sidebar' && showSidebar) {
      return (
        <Container
          variant="default"
          className={cx(mainContentContainerStyles(theme, variant, showSidebar), "main-content-wrapper")}
        >
          <Container
            variant="default"
            className={cx(contentAreaStyles(theme, contentPadding), "main-content")}
            as="main"
          >
            {children}
          </Container>
        </Container>
      );
    }

    return (
      <Container
        variant="default"
        className={cx(contentAreaStyles(theme, contentPadding), "main-content")}
        as="main"
      >
        {children}
      </Container>
    );
  };

  private renderFooter = (): ReactNode => {
    const { footer, showFooter, variant, theme } = this.props;

    if (!showFooter || !footer) return null;

    return (
      <Container
        variant="default"
        className={footerContainerStyles(theme, variant)}
        as="footer"
      >
        {footer}
      </Container>
    );
  };

  private renderMobileOverlay = (): ReactNode => {
    const { showSidebar } = this.props;
    const { isMobileSidebarOpen } = this.state;

    if (!showSidebar) return null;

    return (
      <Container
        variant="default"
        className={cx(mobileOverlayStyles(this.props.theme, isMobileSidebarOpen), "mobile-overlay")}
        onClick={this.handleMobileSidebarClose}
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
      <Container
        variant="default"
        className={cx(createPageLayoutContainerStyles(theme, variant, fullscreen), className || '', isMobileSidebarOpen ? 'mobile-sidebar-open' : '')}
        testId={testId}
        {...rest}
      >
        {this.renderHeader()}

        {variant === 'sidebar' ? (
          <Container variant="default" className={cx(mainContentContainerStyles(theme, variant, true), "content-wrapper")}>
            {this.renderSidebar()}
            {this.renderMainContent()}
          </Container>
        ) : (
          <>
            {this.renderSidebar()}
            {this.renderMainContent()}
          </>
        )}

        {this.renderFooter()}
        {this.renderMobileOverlay()}
      </Container>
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
