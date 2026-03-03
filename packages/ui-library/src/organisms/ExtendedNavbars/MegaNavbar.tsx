/**
 * Mega Navbar Component
 *
 * Enterprise-grade mega navbar with multi-level dropdowns,
 * search, user menu, and comprehensive theming.
 *
 * @author QuietSpace UI Library
 * @version 1.0.0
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
      <div key={item.id} style={{ position: 'relative' }}>
        <button
          className={itemStyles}
          onClick={() => hasChildren ? this.handleDropdownToggle(item.id) : this.handleItemClick(item)}
          disabled={item.disabled}
        >
          {item.icon && <span>{item.icon}</span>}
          <span>{item.label}</span>
          {hasChildren && (
            <span style={{
              marginLeft: theme.spacing.xs,
              transform: isActive ? 'rotate(180deg)' : 'rotate(0deg)',
              transition: 'transform 0.2s ease'
            }}>
              ▼
            </span>
          )}
        </button>

        {/* Mega Dropdown */}
        {hasChildren && isActive && (
          <div style={{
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
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: theme.spacing.md
              }}>
                {item.children!.map(child => (
                  <button
                    key={child.id}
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
                  >
                    {child.icon && <span>{child.icon}</span>}
                    <div>
                      <div style={{ fontWeight: theme.typography.fontWeight.medium }}>
                        {child.label}
                      </div>
                      {child.metadata?.description && (
                        <div style={{
                          fontSize: theme.typography.fontSize.xs,
                          color: theme.colors.text.secondary
                        }}>
                          {child.metadata.description}
                        </div>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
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
      <div className={userMenuStyles}>
        <img
          src={user.avatar || '/default-avatar.png'}
          alt={user.name}
          className="user-avatar"
          title={user.name}
        />

        <div className="user-dropdown">
          <div className="user-info">
            <div className="user-name">{user.name}</div>
            {user.role && (
              <div className="user-role">{user.role}</div>
            )}
          </div>

          <button className="dropdown-item">Profile</button>
          <button className="dropdown-item">Settings</button>
          <button className="dropdown-item">Logout</button>
        </div>
      </div>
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
      <nav
        className={combinedClassName}
        data-testid={testId}
        role="navigation"
        aria-label="Mega navigation"
      >
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          width: '100%'
        }}>
          {/* Left Section - Logo and Navigation */}
          <div style={{ display: 'flex', alignItems: 'center', gap: navbarTheme.spacing.xl }}>
            {/* Logo */}
            {logo && (
              <div className={logoStyles}>
                {typeof logo === 'string' ? (
                  <img src={logo} alt="Logo" className="logo-image" />
                ) : (
                  logo
                )}
              </div>
            )}

            {/* Navigation Items */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: navbarTheme.spacing.md
            }}>
              {items.map(item => this.renderNavbarItem(item))}
            </div>
          </div>

          {/* Right Section - Search and User Menu */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: navbarTheme.spacing.md
          }}>
            {/* Search */}
            {config?.showSearch !== false && (
              <div className={searchStyles}>
                <span className="search-icon">🔍</span>
                <input
                  type="text"
                  className="search-input"
                  placeholder={searchPlaceholder}
                  value={this.state.searchQuery}
                  onChange={this.handleSearch}
                  style={{ width: '300px' }}
                />
              </div>
            )}

            {/* User Menu */}
            {config?.showUserMenu !== false && this.renderUserMenu()}
          </div>
        </div>
      </nav>
    );
  }
}

export default MegaNavbar;
