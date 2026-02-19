/**
 * UserQueryItem Component
 * 
 * Enterprise user query item component for search results and user lists.
 * Follows atomic design principles with theme integration.
 */

import React from 'react';
import { css } from '@emotion/react';
import { ThemeTokens, THEME_DEFAULTS } from '@quiet-space/core-theming';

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
    const themeTyped = (this.props.theme || THEME_DEFAULTS) as ThemeTokens;
    switch (status) {
      case 'online':
        return themeTyped.colors.semantic.success;
      case 'offline':
        return themeTyped.colors.semantic.info;
      case 'away':
        return themeTyped.colors.semantic.warning;
      case 'busy':
        return themeTyped.colors.semantic.error;
      default:
        return themeTyped.colors.semantic.info;
    }
  };

  /**
   * Highlight text
   */
  highlightText = (text: string, query?: string): React.ReactNode => {
    if (!query || !text) return text;
    const themeTyped = (this.props.theme || THEME_DEFAULTS) as ThemeTokens;

    const parts = text.split(new RegExp(`(${query})`, 'gi'));
    return parts.map((part, index) =>
      part.toLowerCase() === query.toLowerCase() ? (
        <mark key={index} css={css`
          background: ${themeTyped.colors.brand[100]};
          color: ${themeTyped.colors.brand[700]};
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
    const themeTyped = (theme || THEME_DEFAULTS) as ThemeTokens;

    // Container styles
    const containerStyles = css`
      display: flex;
      align-items: center;
      padding: ${themeTyped.spacing.sm} ${themeTyped.spacing.md};
      background: ${selected ? themeTyped.colors.brand[50] : themeTyped.colors.background.primary};
      border: 1px solid ${selected ? themeTyped.colors.brand[200] : themeTyped.colors.border.medium};
      border-radius: ${themeTyped.radius.md};
      cursor: pointer;
      transition: all 0.2s ease;
      
      &:hover {
        background: ${themeTyped.colors.background.secondary};
        border-color: ${themeTyped.colors.border.dark};
      }
      
      &:focus {
        outline: 2px solid ${themeTyped.colors.brand[500]};
        outline-offset: 2px;
      }
    `;

    // Avatar styles
    const avatarStyles = css`
      width: 32px;
      height: 32px;
      border-radius: 50%;
      margin-right: ${themeTyped.spacing.sm};
      background: ${themeTyped.colors.background.secondary};
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: ${themeTyped.typography.fontSize.sm};
      font-weight: ${themeTyped.typography.fontWeight.medium};
      color: ${themeTyped.colors.text.primary};
      flex-shrink: 0;
    `;

    // User info styles
    const userInfoStyles = css`
      flex: 1;
      min-width: 0;
    `;

    // Name styles
    const nameStyles = css`
      font-size: ${themeTyped.typography.fontSize.base};
      font-weight: ${themeTyped.typography.fontWeight.medium};
      color: ${themeTyped.colors.text.primary};
      margin: 0 0 ${themeTyped.spacing.xs} 0;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    `;

    // Email styles
    const emailStyles = css`
      font-size: ${themeTyped.typography.fontSize.sm};
      color: ${themeTyped.colors.text.secondary};
      margin: 0;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    `;

    // Role styles
    const roleStyles = css`
      font-size: ${themeTyped.typography.fontSize.xs};
      color: ${themeTyped.colors.text.secondary};
      margin: 0;
    `;

    // Status indicator styles
    const statusStyles = css`
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: ${this.getStatusColor(user.status)};
      margin-left: ${themeTyped.spacing.xs};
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
