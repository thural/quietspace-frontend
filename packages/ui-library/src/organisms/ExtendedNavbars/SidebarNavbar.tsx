/**
 * Sidebar Navbar Component
 * 
 * Enterprise-grade sidebar navbar with collapsible navigation,
 * user menu, and comprehensive theming.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import * as React from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { 
  ISidebarNavbarProps, 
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
  createNavbarUserMenuStyles
} from '../styles/ExtendedNavbars.styles';

// Import atoms for composition
import Text from '../../atoms/Text';
import Button from '../../atoms/Button';

/**
 * Sidebar Navbar Component
 * 
 * A comprehensive sidebar navbar that provides collapsible navigation,
 * user menu, and flexible configuration for enterprise applications.
 * Follows atomic design principles as an organism component.
 */
export class SidebarNavbar extends React.PureComponent<ISidebarNavbarProps, IExtendedNavbarState> {
  static defaultProps: Partial<ISidebarNavbarProps> = {
    variant: 'primary',
    size: 'md',
    position: 'fixed',
    collapsed: false,
    testId: 'sidebar-navbar'
  };

  /**
   * Component did mount - initialize state
   */
  public componentDidMount(): void {
    this.setState({
      collapsed: this.props.collapsed || false,
      mobileMenuOpen: false,
      searchQuery: '',
      activeDropdown: null,
      isScrolled: false
    });
  }

  /**
   * Component did update - handle prop changes
   */
  public componentDidUpdate(prevProps: ISidebarNavbarProps): void => {
    if (prevProps.collapsed !== this.props.collapsed) {
      this.setState({ collapsed: this.props.collapsed || false });
    }
  }

  /**
   * Handle collapse toggle
   */
  private handleCollapseToggle = (): void => {
    const newCollapsed = !this.state.collapsed;
    this.setState({ collapsed: newCollapsed });
    
    if (this.props.onCollapseToggle) {
      this.props.onCollapseToggle(newCollapsed);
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
   * Validates component props
   */
  private validateProps = (props: ISidebarNavbarProps): boolean => {
    if (!props.items || props.items.length === 0) {
      console.warn('SidebarNavbar: items prop is required and cannot be empty');
      return false;
    }
    
    return true;
  };

  /**
   * Validates theme prop presence
   */
  private validateTheme = (): void => {
    if (!this.props.theme) {
      throw new Error('SidebarNavbar component requires a theme prop');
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
  private renderNavbarItem = (item: NavbarItem, level: number = 0): React.ReactNode => {
    const { theme, variant } = this.props;
    const { collapsed, activeDropdown } = this.state;
    
    const hasChildren = item.children && item.children.length > 0;
    const isActive = activeDropdown === item.id;
    const itemStyles = createNavbarItemStyles(theme, {
      active: item.active,
      disabled: item.disabled,
      variant,
      type: 'sidebar'
    });
    
    return (
      <div key={item.id} style={{ marginLeft: `${level * 16}px` }}>
        <button
          className={itemStyles}
          onClick={() => hasChildren ? this.handleDropdownToggle(item.id) : this.handleItemClick(item)}
          disabled={item.disabled}
        >
          {item.icon && <span>{item.icon}</span>}
          {!collapsed && (
            <span>{item.label}</span>
          )}
          {item.badge && !collapsed && (
            <span style={{
              background: theme.colors.brand?.['500'] || '#3b82f6',
              color: theme.colors.text.inverse || '#ffffff',
              padding: '2px 6px',
              borderRadius: theme.radius.full,
              fontSize: theme.typography.fontSize.xs,
              marginLeft: 'auto'
            }}>
              {item.badge}
            </span>
          )}
          {hasChildren && !collapsed && (
            <span style={{
              marginLeft: 'auto',
              transform: isActive ? 'rotate(90deg)' : 'rotate(0deg)',
              transition: 'transform 0.2s ease'
            }}>
              ▶
            </span>
          )}
        </button>
        
        {hasChildren && isActive && !collapsed && (
          <div style={{ marginTop: theme.spacing.xs }}>
            {item.children!.map(child => this.renderNavbarItem(child, level + 1))}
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
    const { collapsed } = this.state;
    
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
        
        {!collapsed && (
          <div className="user-info">
            <div className="user-name">{user.name}</div>
            {user.role && (
              <div className="user-role">{user.role}</div>
            )}
          </div>
        )}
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
      variant = 'primary',
      size = 'md',
      position = 'fixed',
      config,
      collapsed = false,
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
      type: 'sidebar',
      variant,
      size,
      position,
      collapsed,
      scrolled: isScrolled,
      shadow: config?.shadow !== false,
      border: config?.border !== false
    });

    const logoStyles = createNavbarLogoStyles(navbarTheme, {
      type: 'sidebar',
      collapsed
    });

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
        aria-label="Sidebar navigation"
      >
        {/* Logo */}
        {logo && (
          <div className={logoStyles}>
            {typeof logo === 'string' ? (
              <img src={logo} alt="Logo" className="logo-image" />
            ) : (
              logo
            )}
            {!collapsed && (
              <span className="logo-text">QuietSpace</span>
            )}
          </div>
        )}
        
        {/* Navigation Items */}
        <div style={{ flex: 1, overflowY: 'auto' }}>
          {items.map(item => this.renderNavbarItem(item))}
        </div>
        
        {/* User Menu */}
        {user && this.renderUserMenu()}
        
        {/* Collapse Toggle */}
        <div style={{ padding: navbarTheme.spacing.md }}>
          <Button
            theme={navbarTheme}
            variant="secondary"
            size="sm"
            onClick={this.handleCollapseToggle}
            style={{ width: '100%' }}
          >
            {collapsed ? '→' : '←'}
          </Button>
        </div>
      </nav>
    );
  }
}

export default SidebarNavbar;
