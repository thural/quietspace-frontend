/**
 * User Header Component
 * 
 * Enterprise-grade user-centric header with profile features,
 * notifications, and comprehensive theming.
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
 * Notification Item
 */
export interface INotificationItem {
  /** Notification ID */
  id: string;
  /** Notification title */
  title: string;
  /** Notification message */
  message: string;
  /** Notification type */
  type?: 'info' | 'success' | 'warning' | 'error';
  /** Notification timestamp */
  timestamp: Date;
  /** Read status */
  read?: boolean;
  /** On click handler */
  onClick?: (notification: INotificationItem) => void;
}

/**
 * User Header Props
 */
export interface IUserHeaderProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Header title */
  title?: string;
  
  /** Logo */
  logo?: React.ReactNode;
  
  /** User information */
  user: {
    name: string;
    email?: string;
    avatar?: string;
    role?: string;
    status?: 'online' | 'offline' | 'away' | 'busy';
  };
  
  /** Notifications */
  notifications?: INotificationItem[];
  
  /** Show notifications */
  showNotifications?: boolean;
  
  /** Show user status */
  showUserStatus?: boolean;
  
  /** Show user role */
  showUserRole?: boolean;
  
  /** Header size */
  size?: 'sm' | 'md' | 'lg';
  
  /** Header variant */
  variant?: 'default' | 'minimal' | 'compact';
  
  /** User menu position */
  userMenuPosition?: 'left' | 'right';
  
  /** Show logo */
  showLogo?: boolean;
  
  /** Show title */
  showTitle?: boolean;
  
  /** Sticky header */
  sticky?: boolean;
  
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
  
  /** On profile click */
  onProfileClick?: () => void;
  
  /** On settings click */
  onSettingsClick?: () => void;
  
  /** On logout click */
  onLogoutClick?: () => void;
  
  /** On notification click */
  onNotificationClick?: (notification: INotificationItem) => void;
  
  /** On mark all as read */
  onMarkAllAsRead?: () => void;
}

/**
 * User Header Component
 * 
 * A comprehensive user-centric header that provides profile features,
 * notifications, and flexible configuration for enterprise applications.
 * Follows atomic design principles as a molecule component.
 */
export class UserHeader extends React.PureComponent<IUserHeaderProps, { 
  userMenuOpen: boolean;
  notificationMenuOpen: boolean;
}> {
  static defaultProps: Partial<IUserHeaderProps> = {
    showNotifications: true,
    showUserStatus: true,
    showUserRole: false,
    size: 'md',
    variant: 'default',
    userMenuPosition: 'right',
    showLogo: true,
    showTitle: false,
    sticky: false,
    testId: 'user-header'
  };

  /**
   * Component state
   */
  public state = {
    userMenuOpen: false,
    notificationMenuOpen: false
  };

  /**
   * Handle user menu click
   */
  private handleUserMenuClick = (): void => {
    this.setState(prevState => ({ 
      userMenuOpen: !prevState.userMenuOpen,
      notificationMenuOpen: false
    }));
  };

  /**
   * Handle notification menu click
   */
  private handleNotificationMenuClick = (): void => {
    this.setState(prevState => ({ 
      notificationMenuOpen: !prevState.notificationMenuOpen,
      userMenuOpen: false
    }));
  };

  /**
   * Handle profile click
   */
  private handleProfileClick = (): void => {
    this.setState({ userMenuOpen: false });
    
    if (this.props.onProfileClick) {
      this.props.onProfileClick();
    }
  };

  /**
   * Handle settings click
   */
  private handleSettingsClick = (): void => {
    this.setState({ userMenuOpen: false });
    
    if (this.props.onSettingsClick) {
      this.props.onSettingsClick();
    }
  };

  /**
   * Handle logout click
   */
  private handleLogoutClick = (): void => {
    this.setState({ userMenuOpen: false });
    
    if (this.props.onLogoutClick) {
      this.props.onLogoutClick();
    }
  };

  /**
   * Handle notification click
   */
  private handleNotificationClick = (notification: INotificationItem): void => {
    this.setState({ notificationMenuOpen: false });
    
    if (this.props.onNotificationClick) {
      this.props.onNotificationClick(notification);
    }
  };

  /**
   * Handle mark all as read
   */
  private handleMarkAllAsRead = (): void => {
    if (this.props.onMarkAllAsRead) {
      this.props.onMarkAllAsRead();
    }
  };

  /**
   * Validates component props
   */
  private validateProps = (props: IUserHeaderProps): boolean => {
    if (!props.theme) {
      console.warn('UserHeader: theme prop is required');
      return false;
    }
    
    if (!props.user) {
      console.warn('UserHeader: user prop is required');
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
      borderBottom: variant === 'minimal' ? 'none' : `1px solid ${theme.colors.border.primary}`,
      boxShadow: sticky ? '0 2px 8px rgba(0, 0, 0, 0.1)' : 'none'
    };
  };

  /**
   * Get user status styles
   */
  private getUserStatusStyles = (): React.CSSProperties => {
    const { theme } = this.props;
    const { user } = this.props;
    
    const statusColors: Record<string, string> = {
      online: theme.colors.semantic?.success || '#10b981',
      offline: theme.colors.text.tertiary || '#6b7280',
      away: theme.colors.semantic?.warning || '#f59e0b',
      busy: theme.colors.semantic?.error || '#ef4444'
    };
    
    return {
      width: '8px',
      height: '8px',
      borderRadius: '50%',
      backgroundColor: statusColors[user.status || 'offline'],
      border: '2px solid white',
      position: 'absolute',
      bottom: 0,
      right: 0
    };
  };

  /**
   * Get notification type styles
   */
  private getNotificationTypeStyles = (type?: string): React.CSSProperties => {
    const { theme } = this.props;
    
    const typeColors: Record<string, string> = {
      info: theme.colors.brand?.['500'] || '#3b82f6',
      success: theme.colors.semantic?.success || '#10b981',
      warning: theme.colors.semantic?.warning || '#f59e0b',
      error: theme.colors.semantic?.error || '#ef4444'
    };
    
    return {
      width: '8px',
      height: '8px',
      borderRadius: '50%',
      backgroundColor: typeColors[type || 'info']
    };
  };

  /**
   * Format timestamp
   */
  private formatTimestamp = (timestamp: Date): string => {
    const now = new Date();
    const diff = now.getTime() - timestamp.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);
    
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;
    return timestamp.toLocaleDateString();
  };

  /**
   * Get unread notification count
   */
  private getUnreadCount = (): number => {
    const { notifications } = this.props;
    
    if (!notifications) return 0;
    
    return notifications.filter(n => !n.read).length;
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
    const { theme, title, showTitle } = this.props;
    
    if (!showTitle || !title) return null;
    
    return (
      <div style={{
        display: 'flex',
        alignItems: 'center',
        marginRight: theme.spacing.xl
      }}>
        <Text
          theme={theme}
          variant="h4"
          weight="bold"
          color="primary"
        >
          {title}
        </Text>
      </div>
    );
  };

  /**
   * Render user section
   */
  private renderUserSection = (): React.ReactNode => {
    const { theme, user, showUserStatus, showUserRole, userMenuPosition } = this.props;
    const { userMenuOpen } = this.state;
    
    const userSectionStyles: React.CSSProperties = {
      display: 'flex',
      alignItems: 'center',
      gap: theme.spacing.sm,
      cursor: 'pointer',
      padding: theme.spacing.sm,
      borderRadius: theme.radius.md,
      transition: 'background-color 0.2s ease',
      ':hover': {
        backgroundColor: theme.colors.background.secondary
      }
    };
    
    return (
      <div style={{ position: 'relative' }}>
        <div style={userSectionStyles} onClick={this.handleUserMenuClick}>
          {/* User Avatar */}
          <div style={{ position: 'relative' }}>
            {user.avatar ? (
              <img
                src={user.avatar}
                alt={user.name}
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  objectFit: 'cover'
                }}
              />
            ) : (
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                backgroundColor: theme.colors.brand?.['500'] || '#3b82f6',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: theme.colors.text.inverse || '#ffffff',
                fontSize: theme.typography.fontSize.lg,
                fontWeight: theme.typography.fontWeight.bold
              }}>
                {user.name.charAt(0).toUpperCase()}
              </div>
            )}
            
            {/* User Status */}
            {showUserStatus && (
              <div style={this.getUserStatusStyles()} />
            )}
          </div>
          
          {/* User Info */}
          <div style={{ textAlign: 'left' }}>
            <Text
              theme={theme}
              variant="body2"
              weight="medium"
              color="primary"
            >
              {user.name}
            </Text>
            {showUserRole && user.role && (
              <Text
                theme={theme}
                variant="caption"
                color="tertiary"
              >
                {user.role}
              </Text>
            )}
          </div>
          
          {/* Dropdown Arrow */}
          <div style={{
            fontSize: theme.typography.fontSize.sm,
            color: theme.colors.text.tertiary,
            transform: userMenuOpen ? 'rotate(180deg)' : 'rotate(0deg)',
            transition: 'transform 0.2s ease'
          }}>
            ▼
          </div>
        </div>
        
        {/* User Dropdown Menu */}
        {userMenuOpen && (
          <div style={{
            position: 'absolute',
            top: '100%',
            [userMenuPosition]: 0,
            background: theme.colors.background.primary,
            border: `1px solid ${theme.colors.border.primary}`,
            borderRadius: theme.radius.md,
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
            minWidth: '200px',
            zIndex: 1000,
            marginTop: theme.spacing.sm
          }}>
            <div style={{ padding: theme.spacing.sm }}>
              {/* Profile Section */}
              <div style={{
                padding: theme.spacing.md,
                borderBottom: `1px solid ${theme.colors.border.primary}`,
                marginBottom: theme.spacing.sm
              }}>
                <Text
                  theme={theme}
                  variant="body2"
                  weight="medium"
                  color="primary"
                  style={{ marginBottom: theme.spacing.xs }}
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
              
              {/* Menu Items */}
              <Text
                theme={theme}
                variant="body2"
                color="primary"
                style={{ padding: `${theme.spacing.sm} ${theme.spacing.md}`, cursor: 'pointer' }}
                onClick={this.handleProfileClick}
              >
                👤 Profile
              </Text>
              <Text
                theme={theme}
                variant="body2"
                color="primary"
                style={{ padding: `${theme.spacing.sm} ${theme.spacing.md}`, cursor: 'pointer' }}
                onClick={this.handleSettingsClick}
              >
                ⚙️ Settings
              </Text>
              <Text
                theme={theme}
                variant="body2"
                color="primary"
                style={{ padding: `${theme.spacing.sm} ${theme.spacing.md}`, cursor: 'pointer' }}
                onClick={this.handleLogoutClick}
              >
                🚪 Logout
              </Text>
            </div>
          </div>
        )}
      </div>
    );
  };

  /**
   * Render notifications
   */
  private renderNotifications = (): React.ReactNode => {
    const { theme, notifications, showNotifications } = this.props;
    const { notificationMenuOpen } = this.state;
    
    if (!showNotifications || !notifications) return null;
    
    const unreadCount = this.getUnreadCount();
    
    return (
      <div style={{ position: 'relative' }}>
        <Button
          theme={theme}
          variant="ghost"
          size="sm"
          onClick={this.handleNotificationMenuClick}
          style={{
            position: 'relative',
            padding: theme.spacing.sm
          }}
        >
          🔔
          
          {/* Unread Badge */}
          {unreadCount > 0 && (
            <span style={{
              position: 'absolute',
              top: '4px',
              right: '4px',
              background: theme.colors.semantic?.error || '#ef4444',
              color: theme.colors.text.inverse || '#ffffff',
              borderRadius: '50%',
              width: '16px',
              height: '16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: theme.typography.fontSize.xs,
              fontWeight: theme.typography.fontWeight.bold
            }}>
              {unreadCount > 9 ? '9+' : unreadCount}
            </span>
          )}
        </Button>
        
        {/* Notification Dropdown */}
        {notificationMenuOpen && (
          <div style={{
            position: 'absolute',
            top: '100%',
            right: 0,
            background: theme.colors.background.primary,
            border: `1px solid ${theme.colors.border.primary}`,
            borderRadius: theme.radius.md,
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
            minWidth: '300px',
            maxHeight: '400px',
            overflowY: 'auto',
            zIndex: 1000,
            marginTop: theme.spacing.sm
          }}>
            {/* Notification Header */}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: theme.spacing.md,
              borderBottom: `1px solid ${theme.colors.border.primary}`
            }}>
              <Text
                theme={theme}
                variant="body2"
                weight="medium"
                color="primary"
              >
                Notifications
              </Text>
              {unreadCount > 0 && (
                <Button
                  theme={theme}
                  variant="ghost"
                  size="xs"
                  onClick={this.handleMarkAllAsRead}
                >
                  Mark all as read
                </Button>
              )}
            </div>
            
            {/* Notification List */}
            {notifications.length > 0 ? (
              notifications.map((notification, index) => (
                <div
                  key={notification.id}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: theme.spacing.sm,
                    padding: theme.spacing.md,
                    borderBottom: index < notifications.length - 1 ? `1px solid ${theme.colors.border.primary}` : 'none',
                    cursor: 'pointer',
                    backgroundColor: notification.read ? 'transparent' : theme.colors.background.secondary,
                    ':hover': {
                      backgroundColor: theme.colors.background.secondary
                    }
                  }}
                  onClick={() => this.handleNotificationClick(notification)}
                >
                  {/* Notification Type Indicator */}
                  <div style={this.getNotificationTypeStyles(notification.type)} />
                  
                  {/* Notification Content */}
                  <div style={{ flex: 1 }}>
                    <Text
                      theme={theme}
                      variant="body2"
                      weight={notification.read ? 'normal' : 'medium'}
                      color="primary"
                      style={{ marginBottom: theme.spacing.xs }}
                    >
                      {notification.title}
                    </Text>
                    <Text
                      theme={theme}
                      variant="caption"
                      color="secondary"
                      style={{ marginBottom: theme.spacing.xs }}
                    >
                      {notification.message}
                    </Text>
                    <Text
                      theme={theme}
                      variant="caption"
                      color="tertiary"
                    >
                      {this.formatTimestamp(notification.timestamp)}
                    </Text>
                  </div>
                </div>
              ))
            ) : (
              <div style={{
                padding: theme.spacing.lg,
                textAlign: 'center'
              }}>
                <Text
                  theme={theme}
                  variant="body2"
                  color="tertiary"
                >
                  No notifications
                </Text>
              </div>
            )}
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
        gap: theme.spacing.sm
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
      userMenuPosition,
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
          {/* Left Section: Logo, Title */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: theme.spacing.lg
          }}>
            {this.renderLogo()}
            {this.renderTitle()}
          </div>
          
          {/* Center Section: Actions */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: theme.spacing.md
          }}>
            {this.renderActions()}
          </div>
          
          {/* Right Section: Notifications, User Menu */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: theme.spacing.md
          }}>
            {this.renderNotifications()}
            {this.renderUserSection()}
          </div>
        </div>
      </header>
    );
  }
}

export default UserHeader;
