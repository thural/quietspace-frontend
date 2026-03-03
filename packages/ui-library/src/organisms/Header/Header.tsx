
import { cx } from '@emotion/css';
import { createRef, ReactNode } from 'react';
import { BaseClassComponent } from '../../components/base/BaseClassComponent';
import { IHeaderNavItem, IHeaderProps, IHeaderState } from './interfaces/IHeader';
import {
  actionsSectionStyles,
  badgeStyles,
  headerContainerStyles,
  logoSectionStyles,
  mobileMenuStyles,
  navigationStyles,
  navItemStyles,
  searchContainerStyles,
  userMenuStyles
} from './styles/Header.styles';
// Import atoms for atomic composition
import Button from '../../atoms/Button';
import Container from '../../atoms/Container';
import Text from '../../atoms/Text';
import Image from '../../atoms/Image';
import StatusIndicator from '../../atoms/StatusIndicator';
// Import molecules for molecular composition
import { FormField } from '../../molecules/form/FormField';

/**
 * Extended state interface for Header component
 */
interface IHeaderExtendedState extends IHeaderState {
  /** Additional state properties if needed */
}

/**
 * Enterprise Header Component
 * 
 * A comprehensive header component with atomic composition.
 * Refactored to use Image and StatusIndicator atoms for better
 * separation of concerns and reusability.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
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
      <Container variant="default" className={logoSectionStyles(theme)}>
        {logo ? (
          <Image
            theme={theme}
            src={logo}
            alt={title || 'Logo'}
            fit="contain"
            className="logo-image"
          />
        ) : (
          <Container variant="default" className="logo">
            <Text variant="h3" className="logo-text">
              {title || 'QuietSpace'}
            </Text>
          </Container>
        )}
      </Container>
    );
  };

  private renderNavigation = (): ReactNode => {
    const { navigation, theme } = this.props;
    const { activeNavItem } = this.state;

    if (!navigation || navigation.length === 0) return null;

    return (
      <Container variant="default" className={navigationStyles(theme)} as="nav">
        {navigation.map((item) => (
          <Container
            key={item.key}
            variant="default"
            as="a"
            href={item.href}
            className={navItemStyles(theme, item.key === activeNavItem, item.disabled)}
            onClick={() => this.handleNavItemClick(item)}
            role="menuitem"
          >
            {item.icon && (
              <Text variant="body2" className="nav-icon">
                {item.icon}
              </Text>
            )}
            <Text variant="body2" className="nav-label">
              {item.label}
            </Text>
            {item.badge && item.badge > 0 && (
              <StatusIndicator
                theme={theme}
                status="info"
                text={item.badge > 99 ? '99+' : item.badge.toString()}
                position="inline"
                size="xs"
                variant="solid"
                className={badgeStyles(theme)}
              />
            )}
          </Container>
        ))}
      </Container>
    );
  };

  private renderSearchInput = (): ReactNode => {
    const { search, theme } = this.props;
    const { searchQuery, isSearchOpen } = this.state;

    if (!search) return null;

    return (
      <Container variant="default" className={searchContainerStyles(theme)}>
        <Button
          variant="ghost"
          size="sm"
          theme={theme}
          onClick={this.handleSearchToggle}
          aria-label="Toggle search"
          className="search-toggle"
        >
          <Text variant="body2">🔍</Text>
        </Button>
        <FormField
          label=""
          name="search"
          value={searchQuery}
          placeholder={search.placeholder}
          type="text"
          size="sm"
          onChange={(value: string) => this.handleSearchChange({ target: { value } } as React.ChangeEvent<HTMLInputElement>)}
          theme={theme}
        />
      </Container>
    );
  };

  private renderUserMenu = (): ReactNode => {
    const { userMenu, theme } = this.props;
    const { isUserMenuOpen } = this.state;

    if (!userMenu) return null;

    return (
      <Container variant="default" className={userMenuStyles(theme)}>
        <Button
          variant="ghost"
          size="sm"
          theme={theme}
          onClick={this.handleUserMenuToggle}
          className="user-menu-trigger"
        >
          <Container variant="default" className="user-avatar">
            {userMenu.avatar ? (
              <Image
                theme={theme}
                src={userMenu.avatar}
                alt={userMenu.name}
                fit="cover"
                className="avatar-image"
              />
            ) : (
              <Text variant="body1" className="avatar-text">
                {userMenu.name.charAt(0).toUpperCase()}
              </Text>
            )}
          </Container>
          <Container variant="default" className="user-info">
            <Container variant="default" className="user-name">
              <Text variant="body2">{userMenu.name}</Text>
            </Container>
            {userMenu.email && (
              <Container variant="default" className="user-email">
                <Text variant="caption">{userMenu.email}</Text>
              </Container>
            )}
          </Container>
        </Button>

        {isUserMenuOpen && (
          <Container variant="default" className="user-dropdown">
            {userMenu.menuItems.map((item) => (
              <Button
                key={item.key}
                variant="ghost"
                size="sm"
                theme={theme}
                href={item.href}
                className={navItemStyles(theme, false, item.disabled)}
                onClick={() => this.handleNavItemClick(item)}
                disabled={item.disabled}
              >
                <Text variant="body2">{item.icon}</Text>
                <Text variant="body2">{item.label}</Text>
              </Button>
            ))}
          </Container>
        )}
      </Container>
    );
  };

  private renderMobileMenu = (): ReactNode => {
    const { theme } = this.props;
    const { isMobileMenuOpen } = this.state;

    return (
      <>
        <Button
          variant="ghost"
          size="sm"
          theme={theme}
          className={mobileMenuStyles(theme)}
          onClick={this.handleMobileMenuToggle}
          aria-label="Toggle mobile menu"
        >
          <Text variant="body1">☰</Text>
        </Button>

        {isMobileMenuOpen && (
          <Container variant="default" className="mobile-menu-overlay">
            <Container variant="default" className="mobile-menu">
              {this.renderNavigation()}
            </Container>
          </Container>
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
      <Container
        variant="default"
        as="header"
        className={cx(headerContainerStyles(theme, variant, sticky, shadow, height), className || '')}
        testId={testId}
        {...rest}
      >
        {this.renderLogo()}
        {this.renderNavigation()}

        <Container variant="default" className={actionsSectionStyles(theme)}>
          {this.renderSearchInput()}
          {this.renderUserMenu()}
          {this.renderMobileMenu()}
        </Container>
      </Container>
    );
  }
}

export default Header;
