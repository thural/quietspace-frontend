/**
 * PureUserCard Component - Enterprise Class-Based Implementation
 * 
 * Pure UI component for user card with no business logic.
 * Follows enterprise patterns with theme integration and prop injection.
 * 
 * Key characteristics:
 * - No business logic or service imports
 * - All data and handlers injected via props
 * - Theme tokens required for styling
 * - Pure UI rendering only
 * 
 * @author QuietSpace Frontend Team
 * @version 1.0.0
 * @since 2026-02-24
 */

import React, { PureComponent, ReactNode } from 'react';
import { cx } from '@emotion/css';

import type {
  IPureUserCardProps,
  IPureUserCardState,
  IUserItem
} from './interfaces/IPureUserCard';
import {
  createUserCardStyles,
  card,
  avatarContainer,
  userInfo,
  userName,
  userBio,
  userMeta,
  userStatus,
  actions,
  actionButton
} from './styles/PureUserCard.styles';

import Container from '../../layout/Container';
import { Text } from '../../typography/Text';
import { Avatar } from '../../display/Avatar';

/**
 * PureUserCard class component with enterprise patterns
 * 
 * This component contains NO business logic - only UI rendering.
 * All user logic is handled by the parent container.
 */
class PureUserCard extends PureComponent<IPureUserCardProps, IPureUserCardState> {

  /**
   * Default props for the component
   */
  static defaultProps: Partial<IPureUserCardProps> = {
    showAvatar: true,
    showBio: true,
    showStatus: true,
    showActions: true,
    avatarSize: 'md',
    variant: 'default',
    className: '',
    testId: 'pure-user-card'
  };

  /**
   * Constructor with proper initialization
   * @param {IPureUserCardProps} props - Component props
   */
  constructor(props: IPureUserCardProps) {
    super(props);

    this.state = {
      isFollowing: props.user?.isFollowing || false
    };

    // Explicit method binding for enterprise patterns
    this.handleUserClick = this.handleUserClick.bind(this);
    this.handleFollow = this.handleFollow.bind(this);
    this.handleUnfollow = this.handleUnfollow.bind(this);
    this.handleMessage = this.handleMessage.bind(this);
  }

  /**
   * Component did mount lifecycle
   */
  public override componentDidMount(): void {
    // Validate props
    this.validateProps();
  }

  /**
   * Component did update lifecycle
   */
  public override componentDidUpdate(prevProps: IPureUserCardProps): void {
    // Handle user changes
    if (prevProps.user?.isFollowing !== this.props.user?.isFollowing) {
      this.setState({ isFollowing: this.props.user?.isFollowing || false });
    }
  }

  /**
   * Validates component props
   * @throws {Error} When required props are missing
   */
  private validateProps(): void {
    const { theme, user } = this.props;

    if (!theme) {
      throw new Error('PureUserCard: theme prop is required for enterprise consistency');
    }

    if (!user) {
      throw new Error('PureUserCard: user prop is required');
    }
  }

  /**
   * Handles user card click
   */
  private handleUserClick = (): void => {
    // Notify parent of user selection
    if (this.props.onUserClick) {
      this.props.onUserClick(this.props.user.id);
    }
  };

  /**
   * Handles follow action
   */
  private handleFollow = (): void => {
    this.setState({ isFollowing: true });

    // Notify parent of follow action
    if (this.props.onFollow) {
      this.props.onFollow(this.props.user.id);
    }
  };

  /**
   * Handles unfollow action
   */
  private handleUnfollow = (): void => {
    this.setState({ isFollowing: false });

    // Notify parent of unfollow action
    if (this.props.onUnfollow) {
      this.props.onUnfollow(this.props.user.id);
    }
  };

  /**
   * Handles message action
   */
  private handleMessage = (): void => {
    // Notify parent of message action
    if (this.props.onMessage) {
      this.props.onMessage(this.props.user.id);
    }
  };

  /**
   * Renders avatar section
   * @returns {ReactNode} Avatar component
   */
  private renderAvatar(): ReactNode {
    const { theme, user, showAvatar, avatarSize } = this.props;

    if (!showAvatar) return null;

    const avatarContainerStyles = avatarContainer({ theme });

    return (
      <div className={avatarContainerStyles}>
        <Avatar
          src={user.avatar}
          alt={user.name}
          size={avatarSize}
          variant="circle"
        />
      </div>
    );
  }

  /**
   * Renders user information
   * @returns {ReactNode} User info component
   */
  private renderUserInfo(): ReactNode {
    const { theme, user, showBio, showStatus } = this.props;
    const userInfoStyles = userInfo({ theme });
    const userNameStyles = userName({ theme });
    const userBioStyles = userBio({ theme });
    const userMetaStyles = userMeta({ theme });

    return (
      <div className={userInfoStyles}>
        <div className={userNameStyles}>
          <Text variant="h4" weight="medium">
            {user.name}
          </Text>
        </div>

        {showBio && user.bio && (
          <div className={userBioStyles}>
            <Text variant="body2" color="secondary">
              {user.bio}
            </Text>
          </div>
        )}

        <div className={userMetaStyles}>
          {showStatus && user.status && (
            <div className={userStatus({ theme, status: user.status })}>
              <Text variant="caption" color="secondary">
                {user.status}
              </Text>
            </div>
          )}
          {user.location && (
            <Text variant="caption" color="secondary">
              📍 {user.location}
            </Text>
          )}
          {user.joinDate && (
            <Text variant="caption" color="secondary">
              📅 Joined {user.joinDate}
            </Text>
          )}
        </div>
      </div>
    );
  }

  /**
   * Renders action buttons
   * @returns {ReactNode} Actions component
   */
  private renderActions(): ReactNode {
    const { theme, showActions, variant } = this.props;
    const { isFollowing } = this.state;

    if (!showActions) return null;

    const actionsStyles = actions({ theme });
    const actionButtonStyles = actionButton({ theme, variant });

    return (
      <div className={actionsStyles}>
        {!isFollowing ? (
          <button
            className={actionButtonStyles}
            onClick={this.handleFollow}
            aria-label={`Follow ${this.props.user.name}`}
          >
            Follow
          </button>
        ) : (
          <button
            className={actionButtonStyles}
            onClick={this.handleUnfollow}
            aria-label={`Unfollow ${this.props.user.name}`}
          >
            Following
          </button>
        )}

        <button
          className={actionButtonStyles}
          onClick={this.handleMessage}
          aria-label={`Message ${this.props.user.name}`}
        >
          Message
        </button>
      </div>
    );
  }

  /**
   * Renders component content
   * @returns {ReactNode} Rendered component
   */
  public override render(): ReactNode {
    const { theme, className, testId, variant, children } = this.props;

    const cardStyles = createUserCardStyles({ theme, variant });

    return (
      <div
        className={cx(cardStyles, className)}
        data-testid={testId}
        onClick={this.handleUserClick}
        role="button"
        tabIndex={0}
        aria-label={`User card for ${this.props.user.name}`}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            this.handleUserClick();
          }
        }}
      >
        <Container variant="default" style={{ display: 'flex', alignItems: 'flex-start', gap: theme.spacing.md }}>
          {this.renderAvatar()}
          <div style={{ flex: 1 }}>
            {this.renderUserInfo()}
            {this.renderActions()}
          </div>
          {children}
        </Container>
      </div>
    );
  }
}

export default PureUserCard;
