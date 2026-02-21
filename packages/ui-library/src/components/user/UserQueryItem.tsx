/**
 * UserQueryItem Component
 * 
 * Enterprise user query item component for search results and user lists.
 * Follows atomic design principles with theme integration.
 */

import React from 'react';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * UserQueryItem component props
 */
export interface IUserQueryItemProps {
  /** User information */
  user: {
    id: string;
    name: string;
    email?: string;
    avatar?: string;
    role?: string;
    department?: string;
    status?: 'online' | 'offline' | 'away' | 'busy';
  };
  /** Query match highlight */
  query?: string;
  /** Selection state */
  selected?: boolean;
  /** Click handler */
  onClick?: (user: any) => void;
  /** Additional CSS class */
  className?: string;
  /** Theme object */
  theme?: ThemeTokens;
}

/**
 * UserQueryItem Component
 */
export class UserQueryItem extends React.Component<IUserQueryItemProps> {
  /**
   * Handle click
   */
  handleClick = () => {
    const { user, onClick } = this.props;
    if (onClick) {
      onClick(user);
    }
  };

  /**
   * Get status color
   */
  getStatusColor = (status?: string): string => {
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
  highlightText = (text: string, query?: string): React.ReactNode => {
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
          border-radius: 2px;
        `}>
          {part}
        </mark>
      ) : (
        part
      )
    );
  };

  /**
   * Render component
   */
  render() {
    const { user, query, selected = false, className, theme } = this.props;
    if (!theme) {
      throw new Error('UserQueryItem component requires a theme prop');
    }

    // Container styles
    const containerStyles = css`
      display: flex;
      align-items: center;
      padding: ${theme.spacing.sm} ${theme.spacing.md};
      background: ${selected ? theme.colors.brand[50] : theme.colors.background.primary};
      border: 1px solid ${selected ? theme.colors.brand[200] : theme.colors.border.medium};
      border-radius: ${theme.radius.md};
      cursor: pointer;
      transition: all 0.2s ease;
      
      &:hover {
        background: ${theme.colors.background.secondary};
        border-color: ${theme.colors.border.dark};
      }
      
      &:focus {
        outline: 2px solid ${theme.colors.brand[500]};
        outline-offset: 2px;
      }
    `;

    // Avatar styles
    const avatarStyles = css`
      width: 32px;
      height: 32px;
      border-radius: 50%;
      margin-right: ${theme.spacing.sm};
      background: ${theme.colors.background.secondary};
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: ${theme.typography.fontSize.sm};
      font-weight: ${theme.typography.fontWeight.medium};
      color: ${theme.colors.text.primary};
      flex-shrink: 0;
    `;

    // User info styles
    const userInfoStyles = css`
      flex: 1;
      min-width: 0;
    `;

    // Name styles
    const nameStyles = css`
      font-size: ${theme.typography.fontSize.base};
      font-weight: ${theme.typography.fontWeight.medium};
      color: ${theme.colors.text.primary};
      margin: 0 0 ${theme.spacing.xs} 0;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    `;

    // Email styles
    const emailStyles = css`
      font-size: ${theme.typography.fontSize.sm};
      color: ${theme.colors.text.secondary};
      margin: 0;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    `;

    // Role styles
    const roleStyles = css`
      font-size: ${theme.typography.fontSize.xs};
      color: ${theme.colors.text.secondary};
      margin: 0;
    `;

    // Status indicator styles
    const statusStyles = css`
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: ${this.getStatusColor(user.status)};
      margin-left: ${theme.spacing.xs};
      flex-shrink: 0;
    `;

    return (
      <div
        className={className}
        css={containerStyles}
        onClick={this.handleClick}
        tabIndex={0}
      >
        {user.avatar && (
          <img
            src={user.avatar}
            alt={user.name}
            css={avatarStyles}
          />
        )}
        {!user.avatar && (
          <div css={avatarStyles}>
            {user.name.charAt(0).toUpperCase()}
          </div>
        )}

        <div css={userInfoStyles}>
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
          <div css={statusStyles} />
        )}
      </div>
    );
  }
}

export default UserQueryItem;
