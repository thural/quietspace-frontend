/**
 * Top Navbar Component
 * 
 * Enterprise-grade top navbar with search, user menu,
 * and comprehensive theming for header navigation.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import * as React from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { 
  ITopNavbarProps, 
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
 * Top Navbar Component
 * 
 * A comprehensive top navbar that provides navigation, search,
 * user menu, and flexible configuration for enterprise applications.
 * Follows atomic design principles as an organism component.
 */
export class TopNavbar extends React.PureComponent<ITopNavbarProps, IExtendedNavbarState> {
  static defaultProps: Partial<ITopNavbarProps> = {
    variant: 'primary',
    size: 'md',
    position: 'fixed',
    searchPlaceholder: 'Search...',
    testId: 'top-navbar'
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
   * Handle mobile menu toggle
   */
  private handleMobileMenuToggle = (): void => {
    this.setState(prevState => ({
      mobileMenuOpen: !prevState.mobileMenuOpen
    }));
  };

  /**
   * Validates component props
   */
  private validateProps = (props: ITopNavbarProps): boolean => {
    if (!props.items || props.items.length === 0) {
      console.warn('TopNavbar: items prop is required and cannot be empty');
      return false;
    }
    
    return true;
  };

  /**
   * Validates theme prop presence
   */
  private validateTheme = (): void => {
    if (!this.props.theme) {
      throw new Error('TopNavbar component requires a theme prop');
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
    const { theme, variant } = this.props;
    
    const itemStyles = createNavbarItemStyles(theme, {
      active: item.active,
      disabled: item.disabled,
      variant,
      type: 'top'
    });
    
    return (
      <button
        key={item.id}
        className={itemStyles}
        onClick={() => this.handleItemClick(item)}
        disabled={item.disabled}
      >
        {item.icon && <span>{item.icon}</span>}
        <span>{item.label}</span>
        {item.badge && (
          <span style={{
            background: theme.colors.brand?.['500'] || '#3b82f6',
            color: theme.colors.text.inverse || '#ffffff',
            padding: '2px 6px',
            borderRadius: theme.radius.full,
            fontSize: theme.typography.fontSize.xs,
            marginLeft: theme.spacing.xs
          }}>
            {item.badge}
          </span>
        )}
      </button>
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
      className,
      testId
    } = this.props;

    const { isScrolled, mobileMenuOpen } = this.state;

    // Validate props
    if (!this.validateProps(this.props)) {
      return null;
    }

    // Get theme
    const navbarTheme = this.getTheme();

    // Generate styles
    const navbarStyles = createExtendedNavbarStyles(navbarTheme, {
      type: 'top',
      variant,
      size,
      position,
      scrolled: isScrolled,
      shadow: config?.shadow !== false,
      border: config?.border !== false
    });

    const logoStyles = createNavbarLogoStyles(navbarTheme, { type: 'top' });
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
        aria-label="Top navigation"
      >
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'space-between',
          width: '100%'
        }}>
          {/* Left Section - Logo and Navigation */}
          <div style={{ display: 'flex', alignItems: 'center', gap: navbarTheme.spacing.lg }}>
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
              gap: navbarTheme.spacing.sm 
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
                />
              </div>
            )}
            
            {/* User Menu */}
            {config?.showUserMenu !== false && this.renderUserMenu()}
            
            {/* Mobile Menu Toggle */}
            <Button
              theme={navbarTheme}
              variant="secondary"
              size="sm"
              onClick={this.handleMobileMenuToggle}
              style={{ display: 'none' }} // Hide on desktop
            >
              ☰
            </Button>
          </div>
        </div>
        
        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div style={{
            position: 'absolute',
            top: '100%',
            left: 0,
            right: 0,
            background: navbarTheme.colors.background.primary,
            border: `1px solid ${navbarTheme.colors.border.primary}`,
            borderTop: 'none',
            padding: navbarTheme.spacing.md,
            display: 'none' // Show only on mobile
          }}>
            {items.map(item => this.renderNavbarItem(item))}
          </div>
        )}
      </nav>
    );
  }
}

export default TopNavbar;
