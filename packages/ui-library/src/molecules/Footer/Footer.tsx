import * as React from 'react';
import type { ReactNode } from 'react';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type {
  IFooterProps,
  IFooterState,
  FooterNavigationItem,
  FooterSocialLink,
  FooterSection
} from './interfaces/IFooter';
import {
  createFooterStyles,
  createResponsiveStyles,
  createFooterAnimations
} from './styles/Footer.styles';
// Import atoms for atomic composition
import Button from '../../atoms/Button';
import Text from '../../atoms/Text';
import Container from '../../atoms/Container';

/**
 * Footer Component
 * 
 * Enterprise-grade footer component with theme integration
 * and responsive design. Follows class-based architecture
 * with proper error boundaries and lifecycle management.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */
class Footer extends React.PureComponent<IFooterProps, IFooterState> {
  static defaultProps: Partial<IFooterProps> = {
    variant: 'default',
    size: 'md',
    layout: 'default',
    bordered: false,
    disabled: false,
    readonly: false,
    loading: false,
    loadingMessage: 'Loading footer...',
    showLogo: true,
    showTitle: true,
    showNavigation: true,
    showSocialLinks: true,
    showCopyright: true,
    showBackToTop: true,
    sticky: false,
    fixed: false,
    height: 120,
    copyright: '© 2024 QuietSpace. All rights reserved.',
    backToTopLabel: 'Back to top',
    emptyMessage: 'No content available',
    ariaLive: 'polite'
  };

  private footerRef = React.createRef<any>();

  constructor(props: IFooterProps) {
    super(props);

    this.state = {
      isMounted: false,
      loading: false,
      activeNavigationItem: undefined,
      activeSection: undefined,
      scrollPosition: 0,
      showBackToTopButton: false,
      error: undefined
    };
  }

  /**
   * Component did mount - set up footer
   */
  public override componentDidMount(): void {
    this.setState({ isMounted: true });
    document.addEventListener('keydown', this.handleDocumentKeydown);
    document.addEventListener('scroll', this.handleScroll);
    this.checkScrollPosition();
  }

  /**
   * Component did update - handle prop changes
   */
  public override componentDidUpdate(prevProps: IFooterProps): void {
    const { loading, navigation, sections } = this.props;

    if (prevProps.loading !== loading) {
      this.setState({ loading: loading || false });
    }

    if (prevProps.navigation !== navigation) {
      this.setState({
        activeNavigationItem: navigation?.find(item => item.active)
      });
    }

    if (prevProps.sections !== sections) {
      this.setState({
        activeSection: sections?.find(section => section.collapsible && !section.collapsed)
      });
    }
  }

  /**
   * Component will unmount - clean up footer
   */
  public override componentWillUnmount(): void {
    document.removeEventListener('keydown', this.handleDocumentKeydown);
    document.removeEventListener('scroll', this.handleScroll);
  }

  /**
   * Handle document keydown
   */
  private handleDocumentKeydown = (e: KeyboardEvent): void => {
    const { disabled, readonly } = this.props;

    if (disabled || readonly) return;

    // Escape key clears selection
    if (e.key === 'Escape') {
      this.clearSelection();
    }
  };

  /**
   * Handle scroll
   */
  private handleScroll = (): void => {
    this.checkScrollPosition();
  };

  /**
   * Check scroll position
   */
  private checkScrollPosition = (): void => {
    const scrollPosition = window.pageYOffset || document.documentElement.scrollTop;
    const showBackToTopButton = scrollPosition > 300;

    this.setState({
      scrollPosition,
      showBackToTopButton
    });
  };

  /**
   * Handle logo click
   */
  private handleLogoClick = (): void => {
    const { disabled, readonly, onLogoClick } = this.props;

    if (disabled || readonly) return;

    onLogoClick?.();
  };

  /**
   * Handle back to top click
   */
  private handleBackToTopClick = (): void => {
    const { disabled, readonly, onBackToTopClick } = this.props;

    if (disabled || readonly) return;

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });

    onBackToTopClick?.();
  };

  /**
   * Handle navigation click
   */
  private handleNavigationClick = (item: FooterNavigationItem): void => {
    const { disabled, readonly, onNavigationClick } = this.props;

    if (disabled || readonly) return;

    this.setState({ activeNavigationItem: item });
    onNavigationClick?.(item);

    if (item.onClick) {
      item.onClick();
    }
  };

  /**
   * Handle social link click
   */
  private handleSocialLinkClick = (link: FooterSocialLink): void => {
    const { disabled, readonly, onSocialLinkClick } = this.props;

    if (disabled || readonly) return;

    onSocialLinkClick?.(link);

    if (link.onClick) {
      link.onClick();
    }
  };

  /**
   * Clear selection
   */
  private clearSelection = (): void => {
    this.setState({
      activeNavigationItem: undefined,
      activeSection: undefined
    });
  };

  /**
   * Render navigation item
   */
  private renderNavigationItem = (item: FooterNavigationItem, index: number): ReactNode => {
    const { activeNavigationItem } = this.state;
    const { theme } = this.props;
    const isActive = activeNavigationItem?.id === item.id;

    return (
      <Button
        key={item.id}
        variant="ghost"
        size="sm"
        theme={theme}
        className={`footer-nav-item ${isActive ? 'active' : ''} ${item.disabled ? 'disabled' : ''}`}
        onClick={(e) => {
          e.preventDefault();
          if (!item.disabled) {
            this.handleNavigationClick(item);
          }
        }}
        role="menuitem"
        aria-selected={isActive}
        aria-disabled={item.disabled}
      >
        {item.icon && (
          <Container variant="default" className="footer-nav-icon">
            {item.icon}
          </Container>
        )}

        <Text variant="body2" className="footer-nav-label">
          {item.label}
        </Text>

        {item.badge && (
          <Container variant="default" className="footer-nav-badge">
            {item.badge}
          </Container>
        )}
      </Button>
    );
  };

  /**
   * Render social link
   */
  private renderSocialLink = (link: FooterSocialLink, index: number): ReactNode => {
    const { theme } = this.props;

    return (
      <Button
        key={link.id}
        variant="ghost"
        size="sm"
        theme={theme}
        className="footer-social-link"
        onClick={(e) => {
          e.preventDefault();
          this.handleSocialLinkClick(link);
        }}
        target={link.external ? '_blank' : '_self'}
        rel={link.external ? 'noopener noreferrer' : ''}
        aria-label={link.label}
      >
        {link.icon && (
          <Container variant="default" className="footer-social-icon">
            {link.icon}
          </Container>
        )}
      </Button>
    );
  };

  /**
   * Render logo
   */
  private renderLogo = (): ReactNode => {
    const { logoRender, logo, title } = this.props;

    if (logoRender) {
      return logoRender();
    }

    return (
      <Container variant="default" className="footer-logo" onClick={this.handleLogoClick}>
        {logo || (
          <Text variant="h3" className="footer-logo-text">
            {title || 'Footer'}
          </Text>
        )}
      </Container>
    );
  };

  /**
   * Render loading state
   */
  private renderLoading = (): ReactNode => {
    const { loadingMessage } = this.props;

    return (
      <Container variant="default" className="footer-loading">
        <Container variant="default" className="footer-spinner">⏳</Container>
        <Text variant="body2">{loadingMessage}</Text>
      </Container>
    );
  };

  /**
   * Render error state
   */
  private renderError = (error: Error): ReactNode => {
    const { theme } = this.props;

    return (
      <Container variant="default" className={css`
        padding: ${theme.spacing.lg};
        background: ${theme.colors.semantic.error};
        color: ${theme.colors.text.inverse};
        border-radius: ${theme.radius.md};
        text-align: center;
      `}>
        <Text variant="h4" className={css`
          font-size: ${theme.typography.fontSize.lg};
          font-weight: ${theme.typography.fontWeight.semibold};
          margin-bottom: ${theme.spacing.sm};
        `}>
          🚨 Footer Error
        </Text>

        <Text variant="body2" className={css`margin: 0 0 ${theme.spacing.md} 0; font-size: ${theme.typography.fontSize.base};`}>
          {error.message}
        </Text>

        <Button
          variant="primary"
          size="sm"
          theme={theme}
          onClick={() => window.location.reload()}
        >
          <Text variant="body2">🔄 Reload</Text>
        </Button>
      </Container>
    );
  };

  public override render(): ReactNode {
    const {
      theme,
      variant = 'default',
      size = 'md',
      layout = 'default',
      bordered = false,
      disabled = false,
      readonly = false,
      loading = false,
      showLogo = true,
      showTitle = true,
      showNavigation = true,
      showSocialLinks = true,
      showCopyright = true,
      showBackToTop = true,
      sticky = false,
      fixed = false,
      height,
      title,
      subtitle,
      logo,
      sections,
      navigation,
      socialLinks,
      copyright,
      backToTopLabel,
      emptyMessage,
      errorMessage,
      className,
      testId,
      id,
      ariaLabel,
      ariaDescribedBy,
      ariaLive = 'polite'
    } = this.props;

    const { isMounted, showBackToTopButton } = this.state;

    if (!isMounted) {
      return null;
    }

    if (loading) {
      return this.renderLoading();
    }

    const footerStyles = createFooterStyles(theme, {
      variant,
      size,
      layout,
      bordered,
      disabled,
      loading,
      sticky,
      fixed,
      hasLogo: showLogo,
      hasTitle: showTitle,
      hasNavigation: showNavigation,
      hasSocialLinks: showSocialLinks,
      hasCopyright: showCopyright,
      hasBackToTop: showBackToTop,
      height
    });
    const responsiveStyles = createResponsiveStyles(theme);
    const animations = createFooterAnimations();

    return (
      <div
        className={css`${footerStyles} ${responsiveStyles} ${animations}`}
        ref={this.footerRef}
        role="contentinfo"
        aria-label={ariaLabel || 'Page Footer'}
        aria-live={ariaLive}
        data-testid={testId}
        id={id}
      >
        {showLogo && (
          <Container variant="default" className="footer-section logo">
            {this.renderLogo()}
          </Container>
        )}

        {showTitle && (
          <Container variant="default" className="footer-section title">
            <Text variant="h2" className="footer-title">
              {title}
            </Text>
            {subtitle && (
              <Text variant="body1" className="footer-subtitle">
                {subtitle}
              </Text>
            )}
          </Container>
        )}

        {showNavigation && navigation && navigation.length > 0 && (
          <Container variant="default" className="footer-section navigation">
            {navigation.map((item, index) => this.renderNavigationItem(item, index))}
          </Container>
        )}

        {showSocialLinks && socialLinks && socialLinks.length > 0 && (
          <Container variant="default" className="footer-section social-links">
            {socialLinks.map((link, index) => this.renderSocialLink(link, index))}
          </Container>
        )}

        {showCopyright && (
          <Container variant="default" className="footer-section copyright">
            <Text variant="body2" className="footer-copyright">
              {copyright}
            </Text>
          </Container>
        )}

        {showBackToTop && showBackToTopButton && (
          <Button
            variant="ghost"
            size="sm"
            theme={theme}
            className="footer-section back-to-top"
            onClick={this.handleBackToTopClick}
          >
            <Container variant="default" className="footer-back-to-top-icon">
              ↑
            </Container>
            <Text variant="body2" className="footer-back-to-top-text">
              {backToTopLabel}
            </Text>
          </Button>
        )}
      </div>
    );
  }
}

export default Footer;
