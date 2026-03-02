import * as React from 'react';
import { PureComponent, ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import Button from '../../../atoms/Button';
import Text from '../../../atoms/Text';
import Container from '../../../atoms/Container';

/**
 * Notification Header Props
 */
export interface INotificationHeaderProps {
  /** Theme tokens */
  theme: ThemeTokens;

  /** Title text */
  title?: string;

  /** Unread count for badge */
  unreadCount?: number;

  /** Show badge */
  showBadge?: boolean;

  /** Refresh handler */
  onRefresh?: () => void;

  /** Loading state */
  refreshing?: boolean;

  /** Additional className */
  className?: string;

  /** Test ID */
  testId?: string;
}

/**
 * Notification Header State
 */
interface INotificationHeaderState {
  isPressed?: boolean;
}

/**
 * Notification Header Molecule
 * 
 * Header component for notification center with title, badge, and refresh button.
 * Extracted from EnterpriseNotificationCenter for reusability.
 */
export class NotificationHeader extends PureComponent<INotificationHeaderProps, INotificationHeaderState> {
  static displayName = 'NotificationHeader';

  static defaultProps: Partial<INotificationHeaderProps> = {
    title: 'Notifications',
    showBadge: false,
    refreshing: false,
    className: '',
    testId: 'notification-header'
  };

  constructor(props: INotificationHeaderProps) {
    super(props);
    this.state = {
      isPressed: false
    };
  }

  /**
   * Handle refresh button mouse down
   */
  private handleRefreshMouseDown = (): void => {
    this.setState({ isPressed: true });
  };

  /**
   * Handle refresh button mouse up
   */
  private handleRefreshMouseUp = (): void => {
    this.setState({ isPressed: false });
  };

  /**
   * Get header container styles
   */
  private getHeaderStyles = (): string => {
    const { theme, className } = this.props;

    return `
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: ${theme.spacing.md} ${theme.spacing.lg};
      border-bottom: 1px solid ${theme.colors.border.light};
      background-color: ${theme.colors.background.primary};
    ${className ? ` ${className}` : ''}`;
  };

  /**
   * Get title section styles
   */
  private getTitleSectionStyles = (): string => {
    const { theme } = this.props;

    return `
      display: flex;
      align-items: center;
      gap: ${theme.spacing.sm};
    `;
  };

  /**
   * Get title styles
   */
  private getTitleStyles = (): string => {
    const { theme } = this.props;

    return `
      margin: 0;
      font-family: system-ui, sans-serif;
      font-size: ${theme.typography.fontSize.lg};
      font-weight: ${theme.typography.fontWeight.semibold};
      color: ${theme.colors.text.primary};
      line-height: ${theme.typography.lineHeight.tight};
    `;
  };

  /**
   * Get badge styles
   */
  private getBadgeStyles = (): string => {
    const { theme, unreadCount } = this.props;

    const baseStyles = `
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-width: 20px;
      height: 20px;
      padding: 0 ${theme.spacing.xs};
      border-radius: 10px;
      font-family: system-ui, sans-serif;
      font-size: ${theme.typography.fontSize.xs};
      font-weight: ${theme.typography.fontWeight.semibold};
      line-height: 1;
      background-color: ${unreadCount && unreadCount > 0 ? theme.colors.brand[500] : theme.colors.background.tertiary};
      color: ${unreadCount && unreadCount > 0 ? theme.colors.text.inverse : theme.colors.text.tertiary};
      border: 1px solid ${unreadCount && unreadCount > 0 ? theme.colors.brand[500] : theme.colors.border.light};
    `;

    return baseStyles;
  };

  /**
   * Get actions section styles
   */
  private getActionsSectionStyles = (): string => {
    const { theme } = this.props;

    return `
      display: flex;
      align-items: center;
      gap: ${theme.spacing.sm};
    `;
  };

  /**
   * Render title section
   */
  private renderTitleSection = (): ReactNode => {
    const { title, showBadge, unreadCount } = this.props;

    return (
      <Container variant="default" className={this.getTitleSectionStyles()}>
        <Text variant="h3" className={this.getTitleStyles()}>
          {title}
        </Text>

        {showBadge && unreadCount && unreadCount > 0 && (
          <Text variant="body2" className={this.getBadgeStyles()}>
            {unreadCount}
          </Text>
        )}
      </Container>
    );
  };

  /**
   * Render actions section
   */
  private renderActionsSection = (): ReactNode => {
    const { onRefresh, refreshing, theme } = this.props;

    if (!onRefresh) {
      return null;
    }

    return (
      <Container variant="default" className={this.getActionsSectionStyles()}>
        <Button
          variant="ghost"
          size="sm"
          onClick={onRefresh}
          disabled={refreshing}
          theme={theme}
          style={{
            transform: this.state.isPressed ? 'scale(0.95)' : 'scale(1)',
            transition: 'transform 0.1s ease'
          }}
          onMouseDown={this.handleRefreshMouseDown}
          onMouseUp={this.handleRefreshMouseUp}
        >
          {refreshing ? '⟳' : '↻'}
        </Button>
      </Container>
    );
  };

  /**
   * Main render method
   */
  public render(): ReactNode {
    const { testId } = this.props;

    return (
      <Container
        variant="default"
        className={this.getHeaderStyles()}
        data-testid={testId}
      >
        {this.renderTitleSection()}
        {this.renderActionsSection()}
      </Container>
    );
  }
}

export default NotificationHeader;
