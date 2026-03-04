/**
 * Mega Navbar Component
 *
 * Enterprise-grade mega navbar with multi-level dropdowns,
 * search, user menu, and comprehensive theming.
 * Refactored to use Container, Text, Button, Image, and StatusIndicator atoms for better
 * separation of concerns and reusability.
 *
 * @author QuietSpace UI Library
 * @version 2.0.0 - Enhanced Atomic Design
 */

import * as React from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type {
  IMegaNavbarProps,
  IExtendedNavbarState,
  NavbarItem,
  ExtendedNavbarVariant,
  ExtendedNavbarSize,
  ExtendedNavbarPosition
} from '../interfaces/ExtendedNavbars.types';
import {
  createExtendedNavbarStyles,
  createNavbarItemStyles,
  createNavbarLogoStyles,
  createNavbarSearchStyles,
  createNavbarUserMenuStyles
} from '../styles/ExtendedNavbars.styles';

// Import atoms for composition
import Text from '../../atoms/Text';
import Button from '../../atoms/Button';
import Container from '../../atoms/Container';
import Image from '../../atoms/Image';
import StatusIndicator from '../../atoms/StatusIndicator';

/**
 * Mega Navbar Component
 *
 * A comprehensive mega navbar that provides multi-level dropdowns,
 * search, user menu, and flexible configuration for enterprise applications.
 * Follows atomic design principles as an organism component.
 */
export class MegaNavbar extends React.PureComponent<IMegaNavbarProps, IExtendedNavbarState> {
  static defaultProps: Partial<IMegaNavbarProps> = {
    variant: 'primary',
    size: 'md',
    position: 'fixed',
    searchPlaceholder: 'Search...',
    testId: 'mega-navbar'
  };

  /**
   * Component did mount - initialize state
   */
  public componentDidMount(): void {
    this.initializeScrollListener();
    this.setState({
      collapsed: false,
      mobileMenuOpen: false,
      searchQuery: '',
      activeDropdown: null,
      isScrolled: false
    });
  }

  /**
   * Component will unmount - cleanup listeners
   */
  public componentWillUnmount(): void {
    this.cleanupScrollListener();
  }

  /**
   * Initialize scroll listener
   */
  private initializeScrollListener = (): void => {
    if (typeof window !== 'undefined') {
      window.addEventListener('scroll', this.handleScroll);
    }
  };

  /**
   * Cleanup scroll listener
   */
  private cleanupScrollListener = (): void => {
    if (typeof window !== 'undefined') {
      window.removeEventListener('scroll', this.handleScroll);
    }
  };

  /**
   * Handle scroll events
   */
  private handleScroll = (): void => {
    const scrollPosition = window.pageYOffset || document.documentElement.scrollTop;
    const isScrolled = scrollPosition > 50;

    if (isScrolled !== this.state.isScrolled) {
      this.setState({ isScrolled });
    }
  };

  /**
   * Handle item click
   */
  private handleItemClick = (item: NavbarItem): void => {
    const { onItemClick } = this.props;

    if (onItemClick) {
      onItemClick(item);
    }
  };

  /**
   * Handle dropdown toggle
   */
  private handleDropdownToggle = (itemId: string): void => {
    this.setState(prevState => ({
      activeDropdown: prevState.activeDropdown === itemId ? null : itemId
    }));
  };

  /**
   * Handle search input
   */
  private handleSearch = (event: React.ChangeEvent<HTMLInputElement>): void => {
    const query = event.target.value;
    this.setState({ searchQuery: query });

    if (this.props.onSearch) {
      this.props.onSearch(query);
    }
  };

  /**
   * Validates component props
   */
  private validateProps = (props: IMegaNavbarProps): boolean => {
    if (!props.items || props.items.length === 0) {
      console.warn('MegaNavbar: items prop is required and cannot be empty');
      return false;
    }

    return true;
  };

  /**
   * Validates theme prop presence
   */
  private validateTheme = (): void => {
    if (!this.props.theme) {
      throw new Error('MegaNavbar component requires a theme prop');
    }
  };

  /**
   * Get theme for styling
   */
  private getTheme = (): ThemeTokens => {
    this.validateTheme();
    return this.props.theme!;
  };

  /**
   * Render navbar item
   */
  private renderNavbarItem = (item: NavbarItem): React.ReactNode => {
    const { theme, variant, dropdownContent } = this.props;
    const { activeDropdown } = this.state;

    const hasChildren = item.children && item.children.length > 0;
    const isActive = activeDropdown === item.id;

    const itemStyles = createNavbarItemStyles(theme, {
      active: item.active,
      disabled: item.disabled,
      variant,
      type: 'mega'
    });

    return (
      <Container key={item.id} variant="default" style={{ position: 'relative' }}>
        <Button
          variant="ghost"
          size="sm"
          className={itemStyles}
          onClick={() => hasChildren ? this.handleDropdownToggle(item.id) : this.handleItemClick(item)}
          disabled={item.disabled}
          theme={theme}
        >
          {item.icon && <Text variant="body2">{item.icon}</Text>}
          <Text variant="body2">{item.label}</Text>
          {hasChildren && (
            <Text variant="body2" style={{
              marginLeft: theme.spacing.xs,
              transform: isActive ? 'rotate(180deg)' : 'rotate(0deg)',
              transition: 'transform 0.2s ease'
            }}>
              ▼
            </Text>
          )}
        </Button>

        {/* Mega Dropdown */}
        {hasChildren && isActive && (
          <Container variant="default" style={{
            position: 'absolute',
            top: '100%',
            left: 0,
            right: 0,
            background: theme.colors.background.primary,
            border: `1px solid ${theme.colors.border.primary}`,
            borderTop: 'none',
            borderRadius: `0 0 ${theme.radius.md} ${theme.radius.md}`,
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
            padding: theme.spacing.lg,
            zIndex: 1000,
            minWidth: '300px'
          }}>
            {/* Custom dropdown content or default children */}
            {dropdownContent?.[item.id] || (
              <Container variant="default" style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: theme.spacing.md
              }}>
                {item.children!.map(child => (
                  <Button
                    key={child.id}
                    variant="ghost"
                    size="sm"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: theme.spacing.sm,
                      padding: theme.spacing.sm,
                      border: 'none',
                      background: 'transparent',
                      color: theme.colors.text.primary,
                      textAlign: 'left',
                      borderRadius: theme.radius.sm,
                      transition: 'all 0.2s ease',
                      cursor: 'pointer'
                    }}
                    onClick={() => this.handleItemClick(child)}
                    disabled={child.disabled}
                    onMouseOver={(e) => {
                      e.currentTarget.style.background = theme.colors.background.secondary;
                    }}
                    onMouseOut={(e) => {
                      e.currentTarget.style.background = 'transparent';
                    }}
                    theme={theme}
                  >
                    {child.icon && <Text variant="body2">{child.icon}</Text>}
                    <Container variant="default">
                      <Text variant="body2" style={{ fontWeight: theme.typography.fontWeight.medium }}>
                        {child.label}
                      </Text>
                      {child.metadata?.description && (
                        <Text variant="caption" style={{
                          fontSize: theme.typography.fontSize.xs,
                          color: theme.colors.text.secondary
                        }}>
                          {child.metadata.description}
                        </Text>
                      )}
                    </Container>
                  </Button>
                ))}
              </Container>
            )}
          </Container>
        )}
      </Container>
    );
  };

  /**
   * Render user menu
   */
  private renderUserMenu = (): React.ReactNode => {
    const { theme, user, variant } = this.props;

    if (!user) return null;

    const userMenuStyles = createNavbarUserMenuStyles(theme, { variant });

    return (
      <Container variant="default" className={userMenuStyles}>
        <Image
          src={user.avatar || '/default-avatar.png'}
          alt={user.name}
          className="user-avatar"
          title={user.name}
        />

        <Container variant="default" className="user-dropdown">
          <Container variant="default" className="user-info">
            <Text variant="body2" className="user-name">{user.name}</Text>
            {user.role && (
              <Text variant="caption" className="user-role">{user.role}</Text>
            )}
          </Container>

          <Button variant="ghost" size="sm" className="dropdown-item" theme={theme}>
            <Text variant="body2">Profile</Text>
          </Button>
          <Button variant="ghost" size="sm" className="dropdown-item" theme={theme}>
            <Text variant="body2">Settings</Text>
          </Button>
          <Button variant="ghost" size="sm" className="dropdown-item" theme={theme}>
            <Text variant="body2">Logout</Text>
          </Button>
        </Container>
      </Container>
    );
  };

  /**
   * Main render method
   */
  public override render(): React.ReactNode {
    const {
      theme,
      items,
      logo,
      user,
      searchPlaceholder = 'Search...',
      variant = 'primary',
      size = 'md',
      position = 'fixed',
      config,
      dropdownContent,
      className,
      testId
    } = this.props;

    const { isScrolled } = this.state;

    // Validate props
    if (!this.validateProps(this.props)) {
      return null;
    }

    // Get theme
    const navbarTheme = this.getTheme();

    // Generate styles
    const navbarStyles = createExtendedNavbarStyles(navbarTheme, {
      type: 'mega',
      variant,
      size,
      position,
      scrolled: isScrolled,
      shadow: config?.shadow !== false,
      border: config?.border !== false
    });

    const logoStyles = createNavbarLogoStyles(navbarTheme, { type: 'mega' });
    const searchStyles = createNavbarSearchStyles(navbarTheme, { variant });

    // Combine class names
    const combinedClassName = [
      navbarStyles,
      className
    ].filter(Boolean).join(' ');

    return (
      <Container
        variant="default"
        as="nav"
        className={combinedClassName}
        testId={testId}
        role="navigation"
        aria-label="Mega navigation"
      >
        <Container variant="default" style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          width: '100%'
        }}>
          {/* Left Section - Logo and Navigation */}
          <Container variant="default" style={{ display: 'flex', alignItems: 'center', gap: navbarTheme.spacing.xl }}>
            {/* Logo */}
            {logo && (
              <Container variant="default" className={logoStyles}>
                {typeof logo === 'string' ? (
                  <Image src={logo} alt="Logo" className="logo-image" />
                ) : (
                  logo
                )}
              </Container>
            )}

            {/* Navigation Items */}
            <Container variant="default" style={{
              display: 'flex',
              alignItems: 'center',
              gap: navbarTheme.spacing.md
            }}>
              {items.map(item => this.renderNavbarItem(item))}
            </Container>
          </Container>

          {/* Right Section - Search and User Menu */}
          <Container variant="default" style={{
            display: 'flex',
            alignItems: 'center',
            gap: navbarTheme.spacing.md
          }}>
            {/* Search */}
            {config?.showSearch !== false && (
              <Container variant="default" className={searchStyles}>
                <Text variant="body2" className="search-icon">🔍</Text>
                <input
                  type="text"
                  className="search-input"
                  placeholder={searchPlaceholder}
                  value={this.state.searchQuery}
                  onChange={this.handleSearch}
                  style={{ width: '300px' }}
                />
              </Container>
            )}

            {/* User Menu */}
            {config?.showUserMenu !== false && this.renderUserMenu()}
          </Container>
        </Container>
      </Container>
    );
  }
}

export default MegaNavbar;
