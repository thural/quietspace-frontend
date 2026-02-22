/**
 * UserQueryItem Component
 * 
 * Enterprise user query item component with theme integration and
 * proper separation of interfaces and styles.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */

import React from 'react';
import { BaseClassComponent } from '../base/BaseClassComponent';
import { IUserQueryItemProps, IUserQueryItemState } from './UserQueryItem/interfaces/IUserQueryItem';
import {
  createUserQueryItemContainerStyles,
  createUserQueryItemHighlightStyles,
  createUserQueryItemAvatarStyles,
  createUserQueryItemInfoStyles,
  createUserQueryItemNameStyles,
  createUserQueryItemEmailStyles,
  createUserQueryItemRoleStyles,
  createUserQueryItemStatusStyles
} from './UserQueryItem/styles';

/**
 * Enterprise UserQueryItem Component
 */
export class UserQueryItem extends BaseClassComponent<IUserQueryItemProps, IUserQueryItemState> {
  static defaultProps: Partial<IUserQueryItemProps> = {
    hasFollowToggle: false
  };

  protected override getInitialState(): Partial<IUserQueryItemState> {
    return {};
  }

  /**
   * Handle click
   */
  private handleClick = (event: React.MouseEvent): void => {
    const { handleItemClick } = this.props;
    if (handleItemClick) {
      handleItemClick(event);
    }
  };

  /**
   * Render main component
   */
  protected override renderContent(): React.ReactNode {
    const { data, hasFollowToggle, children, className, testId, theme } = this.props;

    if (!theme) {
      throw new Error('UserQueryItem component requires a theme prop');
    }

    return (
      <div
        className={[
          createUserQueryItemContainerStyles(theme),
          className || ''
        ].join(' ')}
        onClick={this.handleClick}
        data-testid={testId || 'user-query-item'}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            this.handleClick(e as any);
          }
        }}
      >
        <div className={createUserQueryItemAvatarStyles(theme)}>
          {data.avatar ? (
            <img
              src={data.avatar}
              alt={data.name || data.username || 'User avatar'}
              className={createUserQueryItemAvatarStyles(theme)}
            />
          ) : (
            <div className={createUserQueryItemAvatarStyles(theme)}>
              {data.name?.[0] || data.username?.[0] || '?'}
            </div>
          )}
        </div>

        <div className={createUserQueryItemInfoStyles(theme)}>
          <div className={createUserQueryItemNameStyles(theme)}>
            {data.name || data.username || 'Unknown User'}
          </div>
          {data.email && (
            <div className={createUserQueryItemEmailStyles(theme)}>
              {data.email}
            </div>
          )}
        </div>

        {hasFollowToggle && (
          <div className={createUserQueryItemStatusStyles(theme)}>
            Follow
          </div>
        )}

        {children && (
          <div className={createUserQueryItemHighlightStyles(theme)}>
            {children}
          </div>
        )}
      </div>
    );
  }
}

export default UserQueryItem;

  /**
   * Get status color
   */
  private getStatusColor = (status?: string): string => {
  const { theme } = this.props;
  if (!theme) {
    throw new Error('UserQueryItem component requires a theme prop');
  }
  switch (status) {
    case 'online':
      return theme.colors.semantic.success;
    case 'offline':
      return theme.colors.semantic.info;
    case 'away':
      return theme.colors.semantic.warning;
    case 'busy':
      return theme.colors.semantic.error;
    default:
      return theme.colors.semantic.info;
  }
};

  /**
   * Highlight text
   */
  private highlightText = (text: string, query?: string): React.ReactNode => {
  if (!query || !text) return text;
  const { theme } = this.props;
  if (!theme) {
    throw new Error('UserQueryItem component requires a theme prop');
  }
  const parts = text.split(new RegExp(`(${query})`, 'gi'));
  return parts.map((part, index) =>
    part.toLowerCase() === query.toLowerCase() ? (
      <mark key={index} css={css`
                    background: ${theme.colors.brand[100]};
                    color: ${theme.colors.brand[700]};
                    padding: 1px 2px;
                    border-radius: ${theme.radius.sm};
                `}>
        {part}
      </mark>
    ) : part
  );
};

  /**
   * Render component
   */
  override render(): React.ReactNode {
  const {
    user,
    query,
    selected,
    theme,
    className,
    testId
  } = this.props;

  const containerStyles = createUserQueryItemContainerStyles(theme, { selected });
  const highlightStyles = createUserQueryItemHighlightStyles(theme, { query });
  const avatarStyles = createUserQueryItemAvatarStyles(theme);
  const infoStyles = createUserQueryItemInfoStyles(theme);
  const nameStyles = createUserQueryItemNameStyles(theme);
  const emailStyles = createUserQueryItemEmailStyles(theme);
  const roleStyles = createUserQueryItemRoleStyles(theme);
  const statusStyles = createUserQueryItemStatusStyles(theme);

  return (
    <div
      css={containerStyles}
      className={className}
      data-testid={testId}
      onClick={this.handleClick}
    >
      {user.avatar && (
        <img
          css={avatarStyles}
          src={user.avatar}
          alt={`${user.name} avatar`}
        />
      )}
      {!user.avatar && (
        <div css={avatarStyles}>
          {user.name.charAt(0).toUpperCase()}
        </div>
      )}
      <div css={infoStyles}>
        <div css={nameStyles}>
          {this.highlightText(user.name, query)}
        </div>
        {user.email && (
          <div css={emailStyles}>
            {this.highlightText(user.email, query)}
          </div>
        )}
        {user.role && (
          <div css={roleStyles}>
            {user.role}
          </div>
        )}
      </div>
      {user.status && (
        <div css={statusStyles} title={`Status: ${user.status}`} />
      )}
    </div>
  );
}
}

export default UserQueryItem;
