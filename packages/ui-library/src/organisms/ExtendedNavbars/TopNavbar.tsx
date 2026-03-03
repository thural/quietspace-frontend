/**
 * Top Navbar Component
 * 
 * Enterprise-grade top navbar with search, user menu,
 * and comprehensive theming for header navigation.
 * Refactored to use Container, Image, and StatusIndicator atoms for better
 * separation of concerns and reusability.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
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
import Container from '../../atoms/Container';
import Image from '../../atoms/Image';
import StatusIndicator from '../../atoms/StatusIndicator';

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
      <Button
        key={item.id}
        variant="ghost"
        size="sm"
        theme={theme}
        className={itemStyles}
        onClick={() => this.handleItemClick(item)}
        disabled={item.disabled}
      >
        {item.icon && <Text variant="body2">{item.icon}</Text>}
        <Text variant="body2">{item.label}</Text>
        {item.badge && (
          <StatusIndicator
            theme={theme}
            status="info"
            text={item.badge.toString()}
            position="inline"
            size="xs"
            variant="solid"
          />
        )}
      </Button>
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
          theme={theme}
          src={user.avatar || '/default-avatar.png'}
          alt={user.name}
          fit="cover"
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
          
          <Button variant="ghost" size="sm" theme={theme} className="dropdown-item">
            <Text variant="body2">Profile</Text>
          </Button>
          <Button variant="ghost" size="sm" theme={theme} className="dropdown-item">
            <Text variant="body2">Settings</Text>
          </Button>
          <Button variant="ghost" size="sm" theme={theme} className="dropdown-item">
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
      <Container
        variant="default"
        as="nav"
        className={combinedClassName}
        testId={testId}
        role="navigation"
        aria-label="Top navigation"
      >
        <Container variant="default" style={{ 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'space-between',
          width: '100%'
        }}>
          {/* Left Section - Logo and Navigation */}
          <Container variant="default" style={{ display: 'flex', alignItems: 'center', gap: navbarTheme.spacing.lg }}>
            {/* Logo */}
            {logo && (
              <Container variant="default" className={logoStyles}>
                {typeof logo === 'string' ? (
                  <Image
                    theme={theme}
                    src={logo}
                    alt="Logo"
                    fit="contain"
                    className="logo-image"
                  />
                ) : (
                  logo
                )}
              </Container>
            )}
            
            {/* Navigation Items */}
            <Container variant="default" style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: navbarTheme.spacing.sm 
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
                />
              </Container>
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
              <Text variant="body2">☰</Text>
            </Button>
          </Container>
        </Container>
        
        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <Container variant="default" style={{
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
          </Container>
        )}
      </Container>
    );
  }
}

export default TopNavbar;
