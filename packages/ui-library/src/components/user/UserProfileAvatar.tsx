/**
 * UserProfileAvatar Component
 * 
 * Enterprise user profile avatar component with status indicators and theme integration.
 */

import React from 'react';
import { css, cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

export interface IUserProfileAvatarProps {
  /** Avatar URL */
  src?: string;
  /** User name */
  name: string;
  /** Size variant */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  /** Status indicator */
  status?: 'online' | 'offline' | 'away' | 'busy';
  /** Click handler */
  onClick?: () => void;
  /** Additional CSS class */
  className?: string;
  /** Theme object */
  theme?: ThemeTokens;
}

export type UserStatusType = 'online' | 'offline' | 'away' | 'busy';

export class UserProfileAvatar extends React.Component<IUserProfileAvatarProps> {
  render() {
    const { src, name, size = 'md', status, onClick, className, theme } = this.props;
    if (!theme) {
      throw new Error('UserProfileAvatar component requires a theme prop');
    }

    const sizeMap = {
      xs: 24,
      sm: 32,
      md: 48,
      lg: 64,
      xl: 96
    };

    const dimensions = sizeMap[size];

    const containerStyles = css`
      position: relative;
      display: inline-block;
      cursor: ${onClick ? 'pointer' : 'default'};
    `;

    const avatarStyles = css`
      width: ${dimensions}px;
      height: ${dimensions}px;
      border-radius: 50%;
      background: ${theme.colors.background.secondary};
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 600;
      color: ${theme.colors.text.primary};
    `;

    const statusStyles = css`
      position: absolute;
      bottom: 0;
      right: 0;
      width: 12px;
      height: 12px;
      border-radius: 50%;
      border: 2px solid ${theme.colors.background.primary};
      background: ${status === 'online' ? theme.colors.semantic.success :
        status === 'offline' ? theme.colors.semantic.info :
          status === 'away' ? theme.colors.semantic.warning :
            theme.colors.semantic.error};
    `;

    return (
      <div className={cx(containerStyles, className)} onClick={onClick}>
        {src ? (
          <img
            src={src}
            alt={name}
            className={css(avatarStyles)}
            style={{ width: dimensions, height: dimensions }}
          />
        ) : (
          <div className={css(avatarStyles)}>
            {name.charAt(0).toUpperCase()}
          </div>
        )}
        {status && (
          <div className={css(statusStyles)} />
        )}
      </div>
    );
  }
}

export default UserProfileAvatar;
