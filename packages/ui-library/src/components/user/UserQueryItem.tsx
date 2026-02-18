/**
 * UserQueryItem Component
 * 
 * Enterprise user query item component for search results and user lists.
 * Follows atomic design principles with theme integration.
 */

import React from 'react';
import { css } from '@emotion/react';
import { getSpacing, getColor, getRadius, getTypography } from '../../utils';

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
  theme?: any;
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
    const theme = this.props.theme || {};
    switch (status) {
      case 'online':
        return getColor(theme, 'semantic.success');
      case 'offline':
        return getColor(theme, 'semantic.secondary');
      case 'away':
        return getColor(theme, 'semantic.warning');
      case 'busy':
        return getColor(theme, 'semantic.danger');
      default:
        return getColor(theme, 'semantic.secondary');
    }
  };

  /**
   * Highlight text
   */
  highlightText = (text: string, query?: string): React.ReactNode => {
    if (!query || !text) return text;
    
    const parts = text.split(new RegExp(`(${query})`, 'gi'));
    return parts.map((part, index) => 
      part.toLowerCase() === query.toLowerCase() ? (
        <mark key={index} css={css`
          background: ${getColor(this.props.theme, 'brand.100')};
          color: ${getColor(this.props.theme, 'brand.700')};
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

    // Container styles
    const containerStyles = css`
      display: flex;
      align-items: center;
      padding: ${getSpacing(theme, 'sm')} ${getSpacing(theme, 'md')};
      background: ${selected ? getColor(theme, 'brand.50') : getColor(theme, 'background.primary')};
      border: 1px solid ${selected ? getColor(theme, 'brand.200') : getColor(theme, 'border.default')};
      border-radius: ${getRadius(theme, 'md')};
      cursor: pointer;
      transition: all 0.2s ease;
      
      &:hover {
        background: ${getColor(theme, 'background.secondary')};
        border-color: ${getColor(theme, 'border.hover')};
      }
      
      &:focus {
        outline: 2px solid ${getColor(theme, 'brand.500')};
        outline-offset: 2px;
      }
    `;

    // Avatar styles
    const avatarStyles = css`
      width: 32px;
      height: 32px;
      border-radius: 50%;
      margin-right: ${getSpacing(theme, 'sm')};
      background: ${getColor(theme, 'background.secondary')};
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: ${getTypography(theme, 'fontSize.sm')};
      font-weight: ${getTypography(theme, 'fontWeight.medium')};
      color: ${getColor(theme, 'text.primary')};
      flex-shrink: 0;
    `;

    // User info styles
    const userInfoStyles = css`
      flex: 1;
      min-width: 0;
    `;

    // Name styles
    const nameStyles = css`
      font-size: ${getTypography(theme, 'fontSize.md')};
      font-weight: ${getTypography(theme, 'fontWeight.medium')};
      color: ${getColor(theme, 'text.primary')};
      margin: 0 0 ${getSpacing(theme, 'xs')} 0;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    `;

    // Email styles
    const emailStyles = css`
      font-size: ${getTypography(theme, 'fontSize.sm')};
      color: ${getColor(theme, 'text.secondary')};
      margin: 0;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    `;

    // Role styles
    const roleStyles = css`
      font-size: ${getTypography(theme, 'fontSize.xs')};
      color: ${getColor(theme, 'text.secondary')};
      margin: 0;
    `;

    // Status indicator styles
    const statusStyles = css`
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: ${this.getStatusColor(user.status)};
      margin-left: ${getSpacing(theme, 'xs')};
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
