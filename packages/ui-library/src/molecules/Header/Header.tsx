import * as React from 'react';
import type { ReactNode } from 'react';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type {
  IHeaderProps,
  IHeaderState,
  HeaderNavigationItem,
  HeaderUser,
  HeaderAction
} from './interfaces/IHeader';
import {
  createHeaderStyles,
  createResponsiveStyles,
  createHeaderAnimations
} from './styles/Header.styles';
// Import atoms for atomic composition
import Button from '../../atoms/Button';
import Text from '../../atoms/Text';
import Container from '../../atoms/Container';

/**
 * Header Component
 * 
 * Enterprise-grade header component with theme integration
 * and responsive design. Follows class-based architecture
 * with proper error boundaries and lifecycle management.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */
class Header extends React.PureComponent<IHeaderProps, IHeaderState> {
  static defaultProps: Partial<IHeaderProps> = {
    variant: 'default',
    size: 'md',
    layout: 'default',
    bordered: false,
    disabled: false,
    readonly: false,
    loading: false,
    loadingMessage: 'Loading header...',
    showLogo: true,
    showTitle: true,
    showNavigation: true,
    showUser: true,
    showActions: true,
    showSearch: false,
    showNotifications: true,
    sticky: false,
    fixed: false,
    height: 64,
    searchPlaceholder: 'Search...',
    emptyMessage: 'No content available',
    ariaLive: 'polite'
  };

  private headerRef = React.createRef<HTMLDivElement>();

  constructor(props: IHeaderProps) {
    super(props);

    this.state = {
      isMounted: false,
      loading: false,
      searchQuery: '',
      activeNavigationItem: undefined,
      userMenuOpen: false,
      notificationPanelOpen: false,
      error: undefined
    };
  }

  /**
   * Component did mount - set up header
   */
  public override componentDidMount(): void {
    this.setState({ isMounted: true });
    document.addEventListener('keydown', this.handleDocumentKeydown);
  }

  /**
   * Component did update - handle prop changes
   */
  public override componentDidUpdate(prevProps: IHeaderProps): void {
    const { loading, navigation } = this.props;

    if (prevProps.loading !== loading) {
      this.setState({ loading: loading || false });
    }

    if (prevProps.navigation !== navigation) {
      this.setState({
        activeNavigationItem: navigation?.find(item => item.active)
      });
    }
  }

  /**
   * Component will unmount - clean up header
   */
  public override componentWillUnmount(): void {
    document.removeEventListener('keydown', this.handleDocumentKeydown);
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
   * Handle logo click
   */
  private handleLogoClick = (): void => {
    const { disabled, readonly, onLogoClick } = this.props;

    if (disabled || readonly) return;

    onLogoClick?.();
  };

  /**
   * Handle user click
   */
  private handleUserClick = (): void => {
    const { disabled, readonly, onUserClick } = this.props;

    if (disabled || readonly) return;

    this.setState(prevState => ({ userMenuOpen: !prevState.userMenuOpen }));
    onUserClick?.();
  };

  /**
   * Handle search
   */
  private handleSearch = (e: React.ChangeEvent<HTMLInputElement>): void => {
    const { disabled, readonly, onSearch } = this.props;

    if (disabled || readonly) return;

    const query = e.target.value;
    this.setState({ searchQuery: query });
    onSearch?.(query);
  };

  /**
   * Handle notification click
   */
  private handleNotificationClick = (): void => {
    const { disabled, readonly, onNotificationClick } = this.props;

    if (disabled || readonly) return;

    this.setState(prevState => ({ notificationPanelOpen: !prevState.notificationPanelOpen }));
    onNotificationClick?.();
  };

  /**
   * Handle navigation click
   */
  private handleNavigationClick = (item: HeaderNavigationItem): void => {
    const { disabled, readonly, onNavigationClick } = this.props;

    if (disabled || readonly) return;

    this.setState({ activeNavigationItem: item });
    onNavigationClick?.(item);

    if (item.onClick) {
      item.onClick();
    }
  };

  /**
   * Clear selection
   */
  private clearSelection = (): void => {
    this.setState({
      activeNavigationItem: undefined,
      userMenuOpen: false,
      notificationPanelOpen: false
    });
  };

  /**
   * Render navigation item
   */
  private renderNavigationItem = (item: HeaderNavigationItem, index: number): ReactNode => {
    const { activeNavigationItem } = this.state;
    const isActive = activeNavigationItem?.id === item.id;

    return (
      <div
        key={item.id}
        className={`header-nav-item ${isActive ? 'active' : ''} ${item.disabled ? 'disabled' : ''}`}
        onClick={() => !item.disabled && this.handleNavigationClick(item)}
        role="menuitem"
        aria-selected={isActive}
        aria-disabled={item.disabled}
      >
        {item.icon && (
          <div className="header-nav-icon">
            {item.icon}
          </div>
        )}

        <span className="header-nav-label">
          {item.label}
        </span>

        {item.badge && (
          <div className="header-nav-badge">
            {item.badge}
          </div>
        )}
      </div>
    );
  };

  /**
   * Render user info
   */
  private renderUserInfo = (user: HeaderUser): ReactNode => {
    const { userRender } = this.props;

    if (userRender) {
      return userRender(user);
    }

    return (
      <div className="header-user-info">
        <div className="header-user-name">
          {user.name}
        </div>

        {user.email && (
          <div className="header-user-email">
            {user.email}
          </div>
        )}
      </div>
    );
  };

  /**
   * Render action
   */
  private renderAction = (action: HeaderAction, index: number): ReactNode => {
    return (
      <button
        key={action.id}
        className={`header-action ${action.variant || 'default'}`}
        onClick={() => !action.disabled && action.onClick?.()}
        disabled={action.disabled}
        aria-label={action.label}
      >
        {action.icon && (
          <div className="header-action-icon">
            {action.icon}
          </div>
        )}

        {action.badge && (
          <div className="header-action-badge">
            {action.badge}
          </div>
        )}
      </button>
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
      <div className="header-logo" onClick={this.handleLogoClick}>
        {logo || (
          <div className="header-logo-text">
            {title || 'Header'}
          </div>
        )}
      </div>
    );
  };

  /**
   * Render loading state
   */
  private renderLoading = (): ReactNode => {
    const { loadingMessage } = this.props;

    return (
      <div className="header-loading">
        <div className="header-spinner">⏳</div>
        {loadingMessage}
      </div>
    );
  };

  /**
   * Render error state
   */
  private renderError = (error: Error): ReactNode => {
    const { theme } = this.props;

    return (
      <div className={css`
        padding: ${theme.spacing.lg};
        background: ${theme.colors.semantic.error};
        color: ${theme.colors.text.inverse};
        border-radius: ${theme.radius.md};
        text-align: center;
      `}>
        <div className={css`
          font-size: ${theme.typography.fontSize.lg};
          font-weight: ${theme.typography.fontWeight.semibold};
          margin-bottom: ${theme.spacing.sm};
        `}>
          🚨 Header Error
        </div>

        <p className={css`
          font-size: ${theme.typography.fontSize.base};
          margin: 0 0 ${theme.spacing.md} 0;
        `}>
          {error.message}
        </p>

        <button
          onClick={() => window.location.reload()}
          className={css`
            padding: ${theme.spacing.sm} ${theme.spacing.md};
            background: ${theme.colors.brand[500]};
            color: ${theme.colors.text.inverse};
            border: none;
            border-radius: ${theme.radius.sm};
            font-size: ${theme.typography.fontSize.sm};
            cursor: pointer;
            transition: all 0.2s ease;
            
            &:hover {
              background: ${theme.colors.brand[600]};
            }
          `}
        >
          🔄 Reload
        </button>
      </div>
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
      showUser = true,
      showActions = true,
      showSearch = false,
      showNotifications = true,
      sticky = false,
      fixed = false,
      height,
      title,
      subtitle,
      logo,
      user,
      navigation,
      actions,
      searchPlaceholder,
      notificationCount,
      emptyMessage,
      errorMessage,
      className,
      testId,
      id,
      ariaLabel,
      ariaDescribedBy,
      ariaLive = 'polite'
    } = this.props;

    const { isMounted, searchQuery, userMenuOpen, notificationPanelOpen } = this.state;

    if (!isMounted) {
      return null;
    }

    if (loading) {
      return this.renderLoading();
    }

    const headerStyles = createHeaderStyles(theme, {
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
      hasUser: showUser,
      hasActions: showActions,
      hasSearch: showSearch,
      hasNotifications: showNotifications,
      height
    });
    const responsiveStyles = createResponsiveStyles(theme);
    const animations = createHeaderAnimations();

    return (
      <div
        className={css`${headerStyles} ${responsiveStyles} ${animations}`}
        ref={this.headerRef}
        role="banner"
        aria-label={ariaLabel || 'Page Header'}
        aria-live={ariaLive}
        data-testid={testId}
        id={id}
      >
        {showLogo && (
          <Container variant="default" className="header-section logo">
            {this.renderLogo()}
          </Container>
        )}

        {showTitle && (
          <Container variant="default" className="header-section title">
            <Text variant="h1" className="header-title">
              {title}
            </Text>
            {subtitle && (
              <Text variant="body2" className="header-subtitle">
                {subtitle}
              </Text>
            )}
          </Container>
        )}

        {showNavigation && navigation && navigation.length > 0 && (
          <Container variant="default" className="header-section navigation">
            {navigation.map((item, index) => this.renderNavigationItem(item, index))}
          </Container>
        )}

        {showSearch && (
          <Container variant="default" className="header-section search">
            <input
              type="text"
              className="header-search-input"
              placeholder={searchPlaceholder}
              value={searchQuery}
              onChange={this.handleSearch}
              aria-label="Search"
            />
          </Container>
        )}

        {showUser && user && (
          <Container variant="default" className="header-section user" onClick={this.handleUserClick}>
            {user.avatar ? (
              <img
                src={user.avatar}
                alt={user.name}
                className="header-user-avatar"
              />
            ) : (
              <div className="header-user-avatar">
                {user.name.charAt(0).toUpperCase()}
              </div>
            )}

            {this.renderUserInfo(user)}

            <div className={`header-user-status ${user.status || 'offline'}`} />
          </Container>
        )}

        {showNotifications && (
          <div className="header-section notifications" onClick={this.handleNotificationClick}>
            <div className="header-notification-icon">
              🔔
            </div>

            {notificationCount && notificationCount > 0 && (
              <div className="header-notification-badge">
                {notificationCount > 99 ? '99+' : notificationCount}
              </div>
            )}
          </div>
        )}

        {showActions && actions && actions.length > 0 && (
          <div className="header-section actions">
            {actions.map((action, index) => this.renderAction(action, index))}
          </div>
        )}
      </div>
    );
  }
}

export default Header;
