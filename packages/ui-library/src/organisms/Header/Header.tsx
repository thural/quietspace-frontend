/** @jsxImportSource @emotion/react */
import { BaseClassComponent, IBaseComponentState } from '../../components/base/BaseClassComponent';
import { ReactNode, createRef } from 'react';
import { IHeaderProps, IHeaderState, IHeaderNavItem, IHeaderUserMenu } from './interfaces/IHeader';
import {
  headerContainerStyles,
  logoSectionStyles,
  navigationStyles,
  navItemStyles,
  actionsSectionStyles,
  searchContainerStyles,
  userMenuStyles,
  mobileMenuStyles,
  badgeStyles
} from './styles/Header.styles';

/**
 * Extended state interface for Header component
 */
interface IHeaderExtendedState extends IHeaderState {
  /** Additional state properties if needed */
}

/**
 * Enterprise Header Component
 * 
 * A comprehensive header component that combines navigation, branding,
 * search functionality, and user actions. Built using enterprise
 * BaseClassComponent pattern with proper lifecycle management.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */
export class Header extends BaseClassComponent<IHeaderProps, IHeaderExtendedState> {
  static displayName = 'Header';

  private searchInputRef = createRef<HTMLInputElement>();

  static defaultProps: Partial<IHeaderProps> = {
    variant: 'default',
    sticky: false,
    shadow: true,
    height: 64,
    search: {
      enabled: true,
      placeholder: 'Search...'
    }
  };

  protected getInitialState(): Partial<IHeaderExtendedState> {
    return {
      isMobileMenuOpen: false,
      isUserMenuOpen: false,
      isSearchOpen: false,
      searchQuery: '',
      activeNavItem: null
    };
  }

  protected onMount(): void {
    super.onMount();
    // Set initial active nav item based on current URL
    this.setInitialActiveNavItem();
  }

  private setInitialActiveNavItem = (): void => {
    const { navigation } = this.props;
    if (navigation && navigation.length > 0) {
      const currentPath = window.location.pathname;
      const activeItem = navigation.find(item =>
        item.href === currentPath || currentPath.startsWith(item.href || '')
      );

      if (activeItem) {
        this.safeSetState({ activeNavItem: activeItem.key });
      }
    }
  };

  private handleNavItemClick = (item: IHeaderNavItem): void => {
    const { disabled } = item;

    if (disabled) return;

    this.safeSetState({ activeNavItem: item.key });

    if (item.href) {
      window.location.href = item.href;
    }
  };

  private handleSearchToggle = (): void => {
    const { isSearchOpen } = this.state;
    this.safeSetState({ isSearchOpen: !isSearchOpen });

    if (!isSearchOpen && this.searchInputRef.current) {
      setTimeout(() => {
        this.searchInputRef.current?.focus();
      }, 100);
    }
  };

  private handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
    const query = event.target.value;
    this.safeSetState({ searchQuery: query });

    const { search } = this.props;
    if (search?.onSearch) {
      search.onSearch(query);
    }
  };

  private handleSearchSubmit = (event: React.FormEvent): void => {
    event.preventDefault();
    const { searchQuery } = this.state;
    const { search } = this.props;

    if (search?.onSearch) {
      search.onSearch(searchQuery);
    }
  };

  private handleUserMenuToggle = (): void => {
    const { isUserMenuOpen } = this.state;
    this.safeSetState({ isUserMenuOpen: !isUserMenuOpen });
  };

  private handleMobileMenuToggle = (): void => {
    const { isMobileMenuOpen } = this.state;
    this.safeSetState({ isMobileMenuOpen: !isMobileMenuOpen });
  };

  private renderLogo = (): ReactNode => {
    const { title, logo, theme } = this.props;

    return (
      <div css={logoSectionStyles(theme)}>
        {logo || (
          <div className="logo">
            {title || 'QuietSpace'}
          </div>
        )}
      </div>
    );
  };

  private renderNavigation = (): ReactNode => {
    const { navigation, theme } = this.props;
    const { activeNavItem } = this.state;

    if (!navigation || navigation.length === 0) return null;

    return (
      <nav css={navigationStyles(theme)}>
        {navigation.map((item) => (
          <a
            key={item.key}
            href={item.href}
            css={navItemStyles(theme, item.key === activeNavItem, item.disabled)}
            onClick={() => this.handleNavItemClick(item)}
            role="menuitem"
          >
            {item.icon}
            {item.label}
            {item.badge && item.badge > 0 && (
              <span css={badgeStyles(theme)}>
                {item.badge > 99 ? '99+' : item.badge}
              </span>
            )}
          </a>
        ))}
      </nav>
    );
  };

  private renderSearch = (): ReactNode => {
    const { search, theme } = this.props;
    const { isSearchOpen, searchQuery } = this.state;

    if (!search?.enabled) return null;

    return (
      <div css={searchContainerStyles(theme, isSearchOpen)}>
        <button
          css={searchContainerStyles(theme, isSearchOpen)}
          className="search-toggle"
          onClick={this.handleSearchToggle}
          aria-label="Toggle search"
        >
          🔍
        </button>
        <input
          ref={this.searchInputRef}
          type="text"
          className="search-input"
          placeholder={search.placeholder}
          value={searchQuery}
          onChange={this.handleSearchChange}
          onKeyDown={(e) => e.key === 'Enter' && this.handleSearchSubmit(e)}
        />
      </div>
    );
  };

  private renderUserMenu = (): ReactNode => {
    const { userMenu, theme } = this.props;
    const { isUserMenuOpen } = this.state;

    if (!userMenu) return null;

    return (
      <div css={userMenuStyles(theme)}>
        <div
          onClick={this.handleUserMenuToggle}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && this.handleUserMenuToggle()}
        >
          <div className="user-avatar">
            {userMenu.avatar ? (
              <img src={userMenu.avatar} alt={userMenu.name} />
            ) : (
              userMenu.name.charAt(0).toUpperCase()
            )}
          </div>
          <div className="user-info">
            <div className="user-name">{userMenu.name}</div>
            {userMenu.email && (
              <div className="user-email">{userMenu.email}</div>
            )}
          </div>
        </div>

        {isUserMenuOpen && (
          <div className="user-dropdown">
            {userMenu.menuItems.map((item) => (
              <a
                key={item.key}
                href={item.href}
                css={navItemStyles(theme, false, item.disabled)}
                onClick={() => this.handleNavItemClick(item)}
              >
                {item.icon}
                {item.label}
              </a>
            ))}
          </div>
        )}
      </div>
    );
  };

  private renderMobileMenu = (): ReactNode => {
    const { theme } = this.props;
    const { isMobileMenuOpen } = this.state;

    return (
      <>
        <button
          css={mobileMenuStyles(theme)}
          onClick={this.handleMobileMenuToggle}
          aria-label="Toggle mobile menu"
        >
          ☰
        </button>

        {isMobileMenuOpen && (
          <div className="mobile-menu-overlay">
            <div className="mobile-menu">
              {this.renderNavigation()}
            </div>
          </div>
        )}
      </>
    );
  };

  protected renderContent(): ReactNode {
    const {
      variant = 'default',
      sticky = false,
      shadow = true,
      height = 64,
      className,
      testId = 'header',
      theme,
      ...rest
    } = this.props;

    return (
      <header
        css={headerContainerStyles(theme, variant, sticky, shadow, height)}
        className={className}
        data-testid={testId}
        {...rest}
      >
        {this.renderLogo()}
        {this.renderNavigation()}

        <div css={actionsSectionStyles(theme)}>
          {this.renderSearch()}
          {this.renderUserMenu()}
          {this.renderMobileMenu()}
        </div>
      </header>
    );
  }
}

export default Header;
