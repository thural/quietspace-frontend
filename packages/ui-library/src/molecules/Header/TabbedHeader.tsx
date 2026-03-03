/**
 * Tabbed Header Component
 * 
 * Enterprise-grade header with tab-based navigation,
 * responsive design, and comprehensive theming.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import * as React from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import {
  createHeaderStyles,
  createResponsiveStyles,
  createHeaderAnimations
} from './styles';

// Import atoms for composition
import Text from '../../atoms/Text';
import Button from '../../atoms/Button';

/**
 * Tab Item
 */
export interface ITabItem {
  /** Tab ID */
  id: string;
  /** Tab label */
  label: string;
  /** Tab icon */
  icon?: React.ReactNode;
  /** Tab disabled state */
  disabled?: boolean;
  /** Tab badge */
  badge?: string | number;
  /** Tab content */
  content?: React.ReactNode;
  /** On click handler */
  onClick?: (tab: ITabItem) => void;
}

/**
 * Tabbed Header Props
 */
export interface ITabbedHeaderProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Header title */
  title?: string;
  
  /** Header subtitle */
  subtitle?: string;
  
  /** Logo */
  logo?: React.ReactNode;
  
  /** Tab items */
  tabs: ITabItem[];
  
  /** Active tab ID */
  activeTabId?: string;
  
  /** Default active tab ID */
  defaultActiveTabId?: string;
  
  /** Header size */
  size?: 'sm' | 'md' | 'lg';
  
  /** Header variant */
  variant?: 'default' | 'minimal' | 'bordered';
  
  /** Show logo */
  showLogo?: boolean;
  
  /** Show title */
  showTitle?: boolean;
  
  /** Show subtitle */
  showSubtitle?: boolean;
  
  /** Tab position */
  tabPosition?: 'left' | 'center' | 'right';
  
  /** Tab orientation */
  tabOrientation?: 'horizontal' | 'vertical';
  
  /** Show tab indicators */
  showTabIndicators?: boolean;
  
  /** Sticky header */
  sticky?: boolean;
  
  /** User menu */
  user?: {
    name: string;
    avatar?: string;
    email?: string;
  };
  
  /** Header actions */
  actions?: Array<{
    id: string;
    label: string;
    icon?: React.ReactNode;
    onClick?: () => void;
  }>;
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** On tab change */
  onTabChange?: (tabId: string) => void;
  
  /** On user menu click */
  onUserMenuClick?: () => void;
}

/**
 * Tabbed Header Component
 * 
 * A comprehensive header with tab-based navigation that provides
 * responsive design and flexible configuration for enterprise applications.
 * Follows atomic design principles as a molecule component.
 */
export class TabbedHeader extends React.PureComponent<ITabbedHeaderProps, { 
  activeTabId: string;
  userMenuOpen: boolean;
}> {
  static defaultProps: Partial<ITabbedHeaderProps> = {
    size: 'md',
    variant: 'default',
    showLogo: true,
    showTitle: true,
    showSubtitle: false,
    tabPosition: 'left',
    tabOrientation: 'horizontal',
    showTabIndicators: true,
    sticky: false,
    testId: 'tabbed-header'
  };

  /**
   * Component state
   */
  public state = {
    activeTabId: this.props.defaultActiveTabId || '',
    userMenuOpen: false
  };

  /**
   * Component did mount - set initial active tab
   */
  public componentDidMount(): void {
    if (this.props.activeTabId) {
      this.setState({ activeTabId: this.props.activeTabId });
    } else if (this.props.tabs.length > 0 && !this.state.activeTabId) {
      this.setState({ activeTabId: this.props.tabs[0].id });
    }
  }

  /**
   * Component did update - sync with props
   */
  public componentDidUpdate(prevProps: ITabbedHeaderProps): void {
    if (prevProps.activeTabId !== this.props.activeTabId && this.props.activeTabId) {
      this.setState({ activeTabId: this.props.activeTabId });
    }
  }

  /**
   * Handle tab click
   */
  private handleTabClick = (tab: ITabItem): void => {
    if (tab.disabled) return;
    
    this.setState({ activeTabId: tab.id });
    
    if (this.props.onTabChange) {
      this.props.onTabChange(tab.id);
    }
    
    if (tab.onClick) {
      tab.onClick(tab);
    }
  };

  /**
   * Handle user menu click
   */
  private handleUserMenuClick = (): void => {
    this.setState(prevState => ({ userMenuOpen: !prevState.userMenuOpen }));
    
    if (this.props.onUserMenuClick) {
      this.props.onUserMenuClick();
    }
  };

  /**
   * Validates component props
   */
  private validateProps = (props: ITabbedHeaderProps): boolean => {
    if (!props.theme) {
      console.warn('TabbedHeader: theme prop is required');
      return false;
    }
    
    if (!props.tabs || props.tabs.length === 0) {
      console.warn('TabbedHeader: tabs prop is required and cannot be empty');
      return false;
    }
    
    return true;
  };

  /**
   * Get theme for styling
   */
  private getTheme = (): ThemeTokens => {
    this.validateTheme();
    return this.props.theme!;
  };

  /**
   * Get header styles
   */
  private getHeaderStyles = (): React.CSSProperties => {
    const { theme, size, variant, sticky } = this.props;
    
    const baseStyles = createHeaderStyles(theme, {
      size: size || 'md',
      variant: variant || 'default'
    });
    
    return {
      ...baseStyles,
      position: sticky ? 'sticky' : 'relative',
      top: sticky ? 0 : 'auto',
      zIndex: sticky ? 100 : 'auto',
      backgroundColor: theme.colors.background.primary,
      borderBottom: variant === 'bordered' ? `1px solid ${theme.colors.border.primary}` : 'none',
      boxShadow: sticky ? '0 2px 8px rgba(0, 0, 0, 0.1)' : 'none'
    };
  };

  /**
   * Get tab styles
   */
  private getTabStyles = (tab: ITabItem, isActive: boolean): React.CSSProperties => {
    const { theme, showTabIndicators } = this.props;
    
    return {
      display: 'flex',
      alignItems: 'center',
      gap: theme.spacing.sm,
      padding: `${theme.spacing.sm} ${theme.spacing.md}`,
      borderRadius: theme.radius.md,
      border: 'none',
      background: isActive ? theme.colors.brand?.['500'] || '#3b82f6' : 'transparent',
      color: isActive ? theme.colors.text.inverse || '#ffffff' : theme.colors.text.primary,
      cursor: tab.disabled ? 'not-allowed' : 'pointer',
      opacity: tab.disabled ? 0.6 : 1,
      transition: 'all 0.2s ease',
      position: 'relative',
      ':hover': !tab.disabled ? {
        backgroundColor: isActive ? theme.colors.brand?.['600'] || '#2563eb' : theme.colors.background.secondary
      } : {}
    };
  };

  /**
   * Get tab indicator styles
   */
  private getTabIndicatorStyles = (isActive: boolean): React.CSSProperties => {
    const { theme } = this.props;
    
    if (!isActive) return { display: 'none' };
    
    return {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      height: '2px',
      backgroundColor: theme.colors.brand?.['500'] || '#3b82f6',
      borderRadius: theme.radius.sm
    };
  };

  /**
   * Render logo section
   */
  private renderLogo = (): React.ReactNode => {
    const { theme, logo, showLogo } = this.props;
    
    if (!showLogo || !logo) return null;
    
    return (
      <div style={{
        display: 'flex',
        alignItems: 'center',
        marginRight: theme.spacing.xl
      }}>
        {logo}
      </div>
    );
  };

  /**
   * Render title section
   */
  private renderTitle = (): React.ReactNode => {
    const { theme, title, subtitle, showTitle, showSubtitle } = this.props;
    
    if (!showTitle && !showSubtitle) return null;
    
    return (
      <div style={{
        marginRight: theme.spacing.xl
      }}>
        {showTitle && title && (
          <Text
            theme={theme}
            variant="h4"
            weight="bold"
            color="primary"
            style={{ marginBottom: showSubtitle && subtitle ? theme.spacing.xs : 0 }}
          >
            {title}
          </Text>
        )}
        {showSubtitle && subtitle && (
          <Text
            theme={theme}
            variant="body2"
            color="secondary"
          >
            {subtitle}
          </Text>
        )}
      </div>
    );
  };

  /**
   * Render tabs
   */
  private renderTabs = (): React.ReactNode => {
    const { theme, tabs, tabPosition, tabOrientation } = this.props;
    const { activeTabId } = this.state;
    
    const tabContainerStyles: React.CSSProperties = {
      display: 'flex',
      flexDirection: tabOrientation === 'vertical' ? 'column' : 'row',
      gap: theme.spacing.sm,
      flex: 1,
      justifyContent: tabPosition === 'center' ? 'center' : tabPosition === 'right' ? 'flex-end' : 'flex-start'
    };
    
    return (
      <div style={tabContainerStyles}>
        {tabs.map(tab => {
          const isActive = tab.id === activeTabId;
          
          return (
            <button
              key={tab.id}
              style={this.getTabStyles(tab, isActive)}
              onClick={() => this.handleTabClick(tab)}
              disabled={tab.disabled}
            >
              {tab.icon && (
                <span style={{ fontSize: theme.typography.fontSize.md }}>
                  {tab.icon}
                </span>
              )}
              
              <Text
                theme={theme}
                variant="body2"
                weight="medium"
                color="inherit"
              >
                {tab.label}
              </Text>
              
              {tab.badge && (
                <span style={{
                  background: theme.colors.semantic?.error || '#ef4444',
                  color: theme.colors.text.inverse || '#ffffff',
                  padding: '2px 6px',
                  borderRadius: theme.radius.sm,
                  fontSize: theme.typography.fontSize.xs,
                  fontWeight: theme.typography.fontWeight.semibold
                }}>
                  {tab.badge}
                </span>
              )}
              
              {/* Tab Indicator */}
              {this.props.showTabIndicators && (
                <div style={this.getTabIndicatorStyles(isActive)} />
              )}
            </button>
          );
        })}
      </div>
    );
  };

  /**
   * Render user menu
   */
  private renderUserMenu = (): React.ReactNode => {
    const { theme, user } = this.props;
    const { userMenuOpen } = this.state;
    
    if (!user) return null;
    
    return (
      <div style={{ position: 'relative' }}>
        <Button
          theme={theme}
          variant="ghost"
          size="sm"
          onClick={this.handleUserMenuClick}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: theme.spacing.sm
          }}
        >
          {user.avatar && (
            <img
              src={user.avatar}
              alt={user.name}
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                objectFit: 'cover'
              }}
            />
          )}
          
          <div style={{ textAlign: 'left' }}>
            <Text
              theme={theme}
              variant="body2"
              weight="medium"
              color="primary"
            >
              {user.name}
            </Text>
            {user.email && (
              <Text
                theme={theme}
                variant="caption"
                color="tertiary"
              >
                {user.email}
              </Text>
            )}
          </div>
        </Button>
        
        {/* User Dropdown */}
        {userMenuOpen && (
          <div style={{
            position: 'absolute',
            top: '100%',
            right: 0,
            background: theme.colors.background.primary,
            border: `1px solid ${theme.colors.border.primary}`,
            borderRadius: theme.radius.md,
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
            minWidth: '200px',
            zIndex: 1000
          }}>
            <div style={{ padding: theme.spacing.sm }}>
              <Text
                theme={theme}
                variant="body2"
                color="primary"
                style={{ padding: `${theme.spacing.xs} ${theme.spacing.sm}`, cursor: 'pointer' }}
              >
                Profile
              </Text>
              <Text
                theme={theme}
                variant="body2"
                color="primary"
                style={{ padding: `${theme.spacing.xs} ${theme.spacing.sm}`, cursor: 'pointer' }}
              >
                Settings
              </Text>
              <Text
                theme={theme}
                variant="body2"
                color="primary"
                style={{ padding: `${theme.spacing.xs} ${theme.spacing.sm}`, cursor: 'pointer' }}
              >
                Logout
              </Text>
            </div>
          </div>
        )}
      </div>
    );
  };

  /**
   * Render actions
   */
  private renderActions = (): React.ReactNode => {
    const { theme, actions } = this.props;
    
    if (!actions || actions.length === 0) return null;
    
    return (
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: theme.spacing.sm,
        marginLeft: theme.spacing.lg
      }}>
        {actions.map(action => (
          <Button
            key={action.id}
            theme={theme}
            variant="ghost"
            size="sm"
            onClick={action.onClick}
          >
            {action.icon && <span style={{ marginRight: theme.spacing.xs }}>{action.icon}</span>}
            {action.label}
          </Button>
        ))}
      </div>
    );
  };

  /**
   * Main render method
   */
  public override render(): React.ReactNode {
    const {
      theme,
      className,
      testId
    } = this.props;

    // Validate props
    if (!this.validateProps(this.props)) {
      return null;
    }

    // Get theme
    const headerTheme = this.getTheme();

    // Generate styles
    const headerStyles = this.getHeaderStyles();

    // Combine class names
    const combinedClassName = [
      className
    ].filter(Boolean).join(' ');

    return (
      <header
        className={combinedClassName}
        data-testid={testId}
        style={headerStyles}
      >
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: `${theme.spacing.md} ${theme.spacing.lg}`,
          maxWidth: '1200px',
          margin: '0 auto',
          width: '100%'
        }}>
          {/* Left Section: Logo, Title, Tabs */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            flex: 1
          }}>
            {this.renderLogo()}
            {this.renderTitle()}
            {this.renderTabs()}
          </div>
          
          {/* Right Section: Actions, User Menu */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: theme.spacing.md
          }}>
            {this.renderActions()}
            {this.renderUserMenu()}
          </div>
        </div>
      </header>
    );
  }
}

export default TabbedHeader;
