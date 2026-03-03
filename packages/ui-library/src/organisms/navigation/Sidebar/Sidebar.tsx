/**
 * Sidebar Organism - Navigation sidebar with ListContainer molecules
 * 
 * Provides comprehensive sidebar navigation with menu items, user profile,
 * and action buttons. Built using ListContainer molecules and atomic
 * components for enterprise-grade consistency.
 * Refactored to use Image and StatusIndicator atoms for better
 * separation of concerns and reusability.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0 - Enhanced Atomic Design
 */

import * as React from 'react';
import { PureComponent, ReactNode } from 'react';
import { css, cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { BaseComponentProps, ComponentSize } from '../../../utils/types';
import Container from '../../../atoms/Container';
import Text from '../../../atoms/Text';
import Button from '../../../atoms/Button';
import Image from '../../../atoms/Image';
import StatusIndicator from '../../../atoms/StatusIndicator';
import { ListContainer } from '../../../molecules/layout/ListContainer';
import type { IListItemConfig } from '../../../molecules/layout/ListContainer/interfaces';

/**
 * Sidebar menu item interface
 */
export interface ISidebarMenuItem {
  /** Item unique identifier */
  id: string;

  /** Item label */
  label: string;

  /** Item icon */
  icon?: ReactNode;

  /** Item badge */
  badge?: number | string;

  /** Whether item is active */
  active?: boolean;

  /** Whether item is disabled */
  disabled?: boolean;

  /** Item click handler */
  onClick?: () => void;

  /** Submenu items */
  submenu?: ISidebarMenuItem[];
}

/**
 * Sidebar user profile interface
 */
export interface ISidebarUserProfile {
  /** User avatar */
  avatar?: string;

  /** User name */
  name: string;

  /** User email */
  email?: string;

  /** User status */
  status?: 'online' | 'offline' | 'away' | 'busy';

  /** Profile click handler */
  onClick?: () => void;
}

/**
 * Sidebar props interface
 */
export interface ISidebarProps extends Omit<BaseComponentProps, 'onClick'> {
  /** Sidebar menu items */
  menuItems: ISidebarMenuItem[];

  /** User profile information */
  userProfile?: ISidebarUserProfile;

  /** Sidebar position */
  position?: 'left' | 'right';

  /** Sidebar width */
  width?: string;

  /** Collapsible sidebar */
  collapsible?: boolean;

  /** Initially collapsed */
  initialCollapsed?: boolean;

  /** Component size */
  size?: ComponentSize;

  /** Show user profile */
  showUserProfile?: boolean;

  /** Action buttons */
  actionButtons?: ReactNode;

  /** Collapse change handler */
  onCollapseChange?: (collapsed: boolean) => void;
}

/**
 * Sidebar state interface
 */
export interface ISidebarState {
  /** Collapsed state */
  isCollapsed: boolean;

  /** Active menu item */
  activeMenuItem: string;

  /** Hovered menu item */
  hoveredMenuItem: string;
}

/**
 * Sidebar Organism Component
 * 
 * Enterprise-grade sidebar navigation organism with molecular composition
 * and comprehensive interaction patterns.
 */
export class Sidebar extends PureComponent<ISidebarProps, ISidebarState> {
  static displayName = 'Sidebar';

  static defaultProps: Partial<ISidebarProps> = {
    position: 'left',
    width: '280px',
    collapsible: true,
    initialCollapsed: false,
    size: 'md',
    showUserProfile: true
  };

  constructor(props: ISidebarProps) {
    super(props);

    this.state = {
      isCollapsed: props.initialCollapsed || false,
      activeMenuItem: '',
      hoveredMenuItem: ''
    };
  }

  /**
   * Get sidebar container styles
   */
  private getSidebarStyles = (): React.CSSProperties => {
    const { position = 'left', width = '280px', theme } = this.props;
    const { isCollapsed } = this.state;
    const currentTheme = theme || ({} as ThemeTokens);

    return {
      position: 'fixed',
      top: 0,
      [position]: 0,
      height: '100vh',
      width: isCollapsed ? '60px' : width,
      backgroundColor: currentTheme.colors.neutral.white,
      border: `1px solid ${currentTheme.colors.neutral[200]}`,
      borderRight: position === 'left' ? `1px solid ${currentTheme.colors.neutral[200]}` : 'none',
      borderLeft: position === 'right' ? `1px solid ${currentTheme.colors.neutral[200]}` : 'none',
      boxShadow: position === 'left' ? currentTheme.shadows.md : 'none',
      transition: 'all 0.3s ease',
      zIndex: 1000,
      overflow: 'hidden'
    };
  };

  /**
   * Get user profile styles
   */
  private getUserProfileStyles = (): React.CSSProperties => {
    const { theme } = this.props;
    const currentTheme = theme || ({} as ThemeTokens);

    return {
      padding: currentTheme.spacing.lg,
      borderBottom: `1px solid ${currentTheme.colors.neutral[200]}`,
      display: 'flex',
      alignItems: 'center',
      gap: currentTheme.spacing.md
    };
  };

  /**
   * Get avatar styles
   */
  private getAvatarStyles = (status?: string): React.CSSProperties => {
    const { theme } = this.props;
    const currentTheme = theme || ({} as ThemeTokens);

    const baseStyles: React.CSSProperties = {
      width: '40px',
      height: '40px',
      borderRadius: '50%',
      objectFit: 'cover',
      border: `2px solid ${currentTheme.colors.neutral[200]}`
    };

    return baseStyles;
  };

  /**
   * Get status indicator styles
   */
  private getStatusStyles = (status?: string): React.CSSProperties => {
    const { theme } = this.props;
    const currentTheme = theme || ({} as ThemeTokens);

    const statusColors = {
      online: currentTheme.colors.semantic.success,
      offline: currentTheme.colors.neutral[400],
      away: currentTheme.colors.semantic.warning,
      busy: currentTheme.colors.semantic.error
    };

    return {
      position: 'absolute',
      bottom: '0px',
      right: '0px',
      width: '12px',
      height: '12px',
      borderRadius: '50%',
      backgroundColor: statusColors[status as keyof typeof statusColors] || currentTheme.colors.neutral[400],
      border: '2px solid white'
    };
  };

  /**
   * Handle sidebar collapse toggle
   */
  private handleCollapseToggle = (): void => {
    const { collapsible, onCollapseChange } = this.props;

    if (!collapsible) return;

    this.setState(prevState => {
      const newCollapsed = !prevState.isCollapsed;
      onCollapseChange?.(newCollapsed);
      return { isCollapsed: newCollapsed };
    });
  };

  /**
   * Handle menu item click
   */
  private handleMenuItemClick = (item: ISidebarMenuItem): void => {
    this.setState({ activeMenuItem: item.id });
    item.onClick?.();
  };

  /**
   * Convert menu items to ListContainer format
   */
  private convertMenuItemsToListItems = (): IListItemConfig[] => {
    const { menuItems } = this.props;
    const { isCollapsed } = this.state;

    return menuItems.map(item => ({
      id: item.id,
      content: isCollapsed ? item.icon : (
        <Container variant="default" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {item.icon && (
            <Container variant="default" style={{ display: 'flex', alignItems: 'center' }}>
              {item.icon}
            </Container>
          )}
          <Text variant="body1" style={{ flex: 1, color: 'inherit' }}>
            {item.label}
          </Text>
          {item.badge && (
            <StatusIndicator
              theme={theme}
              status="info"
              text={item.badge.toString()}
              position="inline"
              size="xs"
              variant="subtle"
            />
          )}
        </Container>
      ),
      title: item.label,
      description: undefined,
      active: item.active || item.id === this.state.activeMenuItem,
      disabled: item.disabled,
      onClick: () => this.handleMenuItemClick(item)
    }));
  };

  /**
   * Render user profile
   */
  private renderUserProfile = (): ReactNode => {
    const { userProfile, showUserProfile, theme } = this.props;
    const { isCollapsed } = this.state;

    if (!showUserProfile || !userProfile || isCollapsed) {
      return null;
    }

    return (
      <Container variant="default" style={this.getUserProfileStyles()}>
        <Container variant="default" style={{ position: 'relative' }}>
          {userProfile.avatar ? (
            <Image
              theme={theme}
              src={userProfile.avatar}
              alt={userProfile.name}
              fit="cover"
              style={this.getAvatarStyles()}
            />
          ) : (
            <Container variant="default" style={{
              ...this.getAvatarStyles(),
              backgroundColor: theme?.colors.neutral[200],
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '18px',
              fontWeight: 'bold',
              color: theme?.colors.text.secondary
            }}>
              <Text variant="body1">{userProfile.name.charAt(0).toUpperCase()}</Text>
            </Container>
          )}
          <StatusIndicator
            theme={theme}
            status={userProfile.status as any}
            position="absolute"
            size="xs"
            variant="solid"
            style={this.getStatusStyles(userProfile.status)}
          />
        </Container>

        <Container variant="default" style={{ flex: 1, minWidth: 0 }}>
          <Text variant="body1" style={{
            fontWeight: 'bold',
            color: theme?.colors.text.primary,
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap'
          }}>
            {userProfile.name}
          </Text>
          {userProfile.email && (
            <Text variant="body2" style={{
              color: theme?.colors.text.secondary,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap'
            }}>
              {userProfile.email}
            </Text>
          )}
        </Container>
      </Container>
    );
  };

  /**
   * Render collapse button
   */
  private renderCollapseButton = (): ReactNode => {
    const { collapsible, theme } = this.props;
    const { isCollapsed } = this.state;

    if (!collapsible) {
      return null;
    }

    return (
      <Button
        variant="ghost"
        size="sm"
        onClick={this.handleCollapseToggle}
        style={{
          position: 'absolute',
          top: theme?.spacing.md,
          right: theme?.spacing.md,
          zIndex: 1001
        }}
        theme={theme}
      >
        <Text variant="body2">{isCollapsed ? '→' : '←'}</Text>
      </Button>
    );
  };

  /**
   * Render Sidebar organism
   */
  public render(): ReactNode {
    const {
      menuItems,
      actionButtons,
      className = '',
      testId,
      theme
    } = this.props;

    return (
      <Container
        variant="default"
        className={cx('sidebar', className)}
        style={this.getSidebarStyles()}
        testId={testId}
        theme={theme}
      >
        {this.renderCollapseButton()}

        {this.renderUserProfile()}

        <Container variant="default" style={{ flex: 1, overflow: 'auto' }}>
          <ListContainer
            items={this.convertMenuItemsToListItems()}
            variant="default"
            clickable
            hoverable
            showDividers={false}
            theme={theme}
          />
        </Container>

        {actionButtons && (
          <Container variant="default" style={{
            padding: theme?.spacing.md,
            borderTop: `1px solid ${theme?.colors.neutral[200]}`
          }}>
            {actionButtons}
          </Container>
        )}
      </Container>
    );
  }
}

export default Sidebar;
