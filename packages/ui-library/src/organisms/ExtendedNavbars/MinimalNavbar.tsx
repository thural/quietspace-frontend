/**
 * Minimal Navbar Component
 * 
 * Enterprise-grade minimal navbar with clean design,
 * essential actions, and comprehensive theming.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import * as React from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { 
  IMinimalNavbarProps, 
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
 * Minimal Navbar Component
 * 
 * A comprehensive minimal navbar that provides clean design,
 * essential actions, and flexible configuration for enterprise applications.
 * Follows atomic design principles as an organism component.
 */
export class MinimalNavbar extends React.PureComponent<IMinimalNavbarProps, IExtendedNavbarState> {
  static defaultProps: Partial<IMinimalNavbarProps> = {
    variant: 'primary',
    size = 'md',
    position = 'fixed',
    testId = 'minimal-navbar'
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
   * Handle action click
   */
  private handleActionClick = (item: NavbarItem): void => {
    const { onActionClick } = this.props;
    
    if (onActionClick) {
      onActionClick(item);
    }
  };

  /**
   * Validates component props
   */
  private validateProps = (props: IMinimalNavbarProps): boolean => {
    // Minimal navbar can work without items if only logo is provided
    if (!props.logo && (!props.actions || props.actions.length === 0)) {
      console.warn('MinimalNavbar: either logo or actions prop is required');
      return false;
    }
    
    return true;
  };

  /**
   * Validates theme prop presence
   */
  private validateTheme = (): void => {
    if (!this.props.theme) {
      throw new Error('MinimalNavbar component requires a theme prop');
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
   * Render action item
   */
  private renderActionItem = (item: NavbarItem): React.ReactNode => {
    const { theme, variant } = this.props;
    
    const itemStyles = createNavbarItemStyles(theme, {
      active: item.active,
      disabled: item.disabled,
      variant,
      type: 'minimal'
    });
    
    return (
      <button
        key={item.id}
        className={itemStyles}
        onClick={() => this.handleActionClick(item)}
        disabled={item.disabled}
        style={{
          padding: theme.spacing.sm,
          borderRadius: theme.radius.full,
          background: theme.colors.background.secondary,
          border: `1px solid ${theme.colors.border.primary}`,
          color: theme.colors.text.primary
        }}
      >
        {item.icon && <span>{item.icon}</span>
        {item.label && <span>{item.label}</span>}
      </button>
    );
  };

  /**
   * Main render method
   */
  public override render(): React.ReactNode {
    const {
      theme,
      logo,
      actions,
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

    // Generate styles
    const navbarStyles = createExtendedNavbarStyles(navbarTheme, {
      type: 'minimal',
      variant,
      size,
      position,
      scrolled: isScrolled,
      shadow: config?.shadow !== false,
      border: config?.border !== false
    });

    const logoStyles = createNavbarLogoStyles(navbarTheme, { type: 'minimal' });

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
        aria-label="Minimal navigation"
      >
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'space-between',
          width: '100%'
        }}>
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
          
          {/* Actions */}
          {actions && actions.length > 0 && (
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: navbarTheme.spacing.sm 
            }}>
              {actions.map(item => this.renderActionItem(item))}
            </div>
          )}
        </div>
      </nav>
    );
  }
}

export default MinimalNavbar;
