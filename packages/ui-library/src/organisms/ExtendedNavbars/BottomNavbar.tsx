/**
 * Bottom Navbar Component
 * 
 * Enterprise-grade bottom navbar with mobile-first navigation,
 * icons, and comprehensive theming.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import * as React from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type {
  IBottomNavbarProps,
  IExtendedNavbarState,
  NavbarItem,
  ExtendedNavbarVariant,
  ExtendedNavbarSize,
  ExtendedNavbarPosition
} from './interfaces/ExtendedNavbars.types';
import {
  createExtendedNavbarStyles,
  createNavbarItemStyles
} from './styles/ExtendedNavbars.styles';

// Import atoms for composition
import Text from '../../atoms/Text';

/**
 * Bottom Navbar Component
 * 
 * A comprehensive bottom navbar that provides mobile-first navigation,
 * icons, and flexible configuration for enterprise applications.
 * Follows atomic design principles as an organism component.
 */
export class BottomNavbar extends React.PureComponent<IBottomNavbarProps, IExtendedNavbarState> {
  static defaultProps: Partial<IBottomNavbarProps> = {
    variant: 'primary',
    size: 'md',
    position: 'fixed',
    showLabels: true,
    testId: 'bottom-navbar'
  };

  constructor(props: IBottomNavbarProps) {
    super(props);
    this.state = {
      collapsed: false,
      mobileMenuOpen: false,
      searchQuery: '',
      activeDropdown: null,
      isScrolled: false
    };
  }

  /**
   * Component did mount - initialize state
   */
  public componentDidMount(): void {
    this.setState({
      collapsed: false,
      mobileMenuOpen: false,
      searchQuery: '',
      activeDropdown: null,
      isScrolled: false
    });
  }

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
  private validateProps = (props: IBottomNavbarProps): boolean => {
    if (!props.items || props.items.length === 0) {
      console.warn('BottomNavbar: items prop is required and cannot be empty');
      return false;
    }

    return true;
  };

  /**
   * Validates theme prop presence
   */
  private validateTheme = (): void => {
    if (!this.props.theme) {
      throw new Error('BottomNavbar component requires a theme prop');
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
    const { theme, variant, activeItem, showLabels } = this.props;

    const isActive = activeItem === item.id;

    const itemStyles = createNavbarItemStyles(theme, {
      active: isActive,
      disabled: item.disabled,
      variant,
      type: 'bottom'
    });

    return (
      <button
        key={item.id}
        className={itemStyles}
        onClick={() => this.handleItemClick(item)}
        disabled={item.disabled}
        style={{
          flexDirection: 'column',
          padding: theme.spacing.xs,
          minWidth: '60px'
        }}
      >
        {item.icon && (
          <span style={{ fontSize: theme.typography.fontSize.lg }}>
            {item.icon}
          </span>
        )}

        {showLabels && (
          <span style={{ fontSize: theme.typography.fontSize.xs }}>
            {item.label}
          </span>
        )}

        {item.badge && (
          <span style={{
            position: 'absolute',
            top: '4px',
            right: '4px',
            background: theme.colors.semantic?.error || '#ef4444',
            color: theme.colors.text.inverse || '#ffffff',
            padding: '2px 4px',
            borderRadius: theme.radius.full,
            fontSize: theme.typography.fontSize.xs,
            minWidth: '16px',
            height: '16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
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
      activeItem,
      variant = 'primary',
      size = 'md',
      position = 'fixed',
      showLabels = true,
      className,
      testId
    } = this.props;

    // Validate props
    if (!this.validateProps(this.props)) {
      return null;
    }

    // Get theme
    const navbarTheme = this.getTheme();

    // Generate styles
    const navbarStyles = createExtendedNavbarStyles(navbarTheme, {
      type: 'bottom',
      variant,
      size,
      position,
      shadow: true,
      border: true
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
        aria-label="Bottom navigation"
        style={{
          display: 'flex',
          justifyContent: 'space-around',
          alignItems: 'center',
          padding: 0
        }}
      >
        {items.map(item => this.renderNavbarItem(item))}
      </nav>
    );
  }
}

export default BottomNavbar;
