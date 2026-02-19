/**
 * UserProfileAvatar Component
 * 
 * Enterprise user profile avatar component with status indicators and theme integration.
 */

import React from 'react';
import { css } from '@emotion/react';
import { ThemeTokens, THEME_DEFAULTS } from '@quiet-space/core-theming';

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
    const themeTyped = (theme || THEME_DEFAULTS) as ThemeTokens;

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
      background: ${themeTyped.colors.background.secondary};
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 600;
      color: ${themeTyped.colors.text.primary};
    `;

    const statusStyles = css`
      position: absolute;
      bottom: 0;
      right: 0;
      width: 12px;
      height: 12px;
      border-radius: 50%;
      border: 2px solid ${themeTyped.colors.background.primary};
      background: ${status === 'online' ? themeTyped.colors.semantic.success :
        status === 'offline' ? themeTyped.colors.semantic.info :
          status === 'away' ? themeTyped.colors.semantic.warning :
            themeTyped.colors.semantic.error};
    `;

    return (
      <div className={className} css={containerStyles} onClick={onClick}>
        {src ? (
          <img
            src={src}
            alt={name}
            css={avatarStyles}
            style={{ width: dimensions, height: dimensions }}
          />
        ) : (
          <div css={avatarStyles}>
            {name.charAt(0).toUpperCase()}
          </div>
        )}
        {status && (
          <div css={statusStyles} />
        )}
      </div>
    );
  }
}

export default UserProfileAvatar;
