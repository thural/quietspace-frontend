/**
 * Centered Navbar Component
 * 
 * Enterprise-grade centered navbar with centered logo,
 * balanced navigation, and comprehensive theming.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import * as React from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { 
  ICenteredNavbarProps, 
  IExtendedNavbarState,
  NavbarItem,
  ExtendedNavbarVariant,
  ExtendedNavbarSize,
  ExtendedNavbarPosition
} from '../interfaces/ExtendedNavbars.types';
import {
  createExtendedNavbarStyles,
  createNavbarItemStyles,
  createNavbarLogoStyles
} from '../styles/ExtendedNavbars.styles';

// Import atoms for composition
import Text from '../../atoms/Text';

/**
 * Centered Navbar Component
 * 
 * A comprehensive centered navbar that provides centered logo,
 * balanced navigation, and flexible configuration for enterprise applications.
 * Follows atomic design principles as an organism component.
 */
export class CenteredNavbar extends React.PureComponent<ICenteredNavbarProps, IExtendedNavbarState> {
  static defaultProps: Partial<ICenteredNavbarProps> = {
    variant: 'primary',
    size = 'md',
    position = 'fixed',
    testId = 'centered-navbar'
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
   * Validates component props
   */
  private validateProps = (props: ICenteredNavbarProps): boolean => {
    if (!props.items || props.items.length === 0) {
      console.warn('CenteredNavbar: items prop is required and cannot be empty');
      return false;
    }
    
    return true;
  };

  /**
   * Validates theme prop presence
   */
  private validateTheme = (): void => {
    if (!this.props.theme) {
      throw new Error('CenteredNavbar component requires a theme prop');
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
   * Split items into left and right sections
   */
  private splitItems = (): { left: NavbarItem[], right: NavbarItem[] } => {
    const { items } = this.props;
    const midPoint = Math.floor(items.length / 2);
    
    return {
      left: items.slice(0, midPoint),
      right: items.slice(midPoint)
    };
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
      type: 'centered'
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
   * Main render method
   */
  public override render(): React.ReactNode {
    const {
      theme,
      items,
      logo,
      variant = 'primary',
      size = 'md',
      position = 'fixed',
      config,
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

    // Split items for centered layout
    const { left, right } = this.splitItems();

    // Generate styles
    const navbarStyles = createExtendedNavbarStyles(navbarTheme, {
      type: 'centered',
      variant,
      size,
      position,
      scrolled: isScrolled,
      shadow: config?.shadow !== false,
      border: config?.border !== false
    });

    const logoStyles = createNavbarLogoStyles(navbarTheme, { type: 'centered' });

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
        aria-label="Centered navigation"
      >
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'space-between',
          width: '100%',
          position: 'relative'
        }}>
          {/* Left Navigation */}
          <div style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: navbarTheme.spacing.md,
            flex: 1
          }}>
            {left.map(item => this.renderNavbarItem(item))}
          </div>
          
          {/* Center Logo */}
          <div className={logoStyles}>
            {typeof logo === 'string' ? (
              <img src={logo} alt="Logo" className="logo-image" />
            ) : (
              logo
            )}
          </div>
          
          {/* Right Navigation */}
          <div style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: navbarTheme.spacing.md,
            flex: 1,
            justifyContent: 'flex-end'
          }}>
            {right.map(item => this.renderNavbarItem(item))}
          </div>
        </div>
      </nav>
    );
  }
}

export default CenteredNavbar;
