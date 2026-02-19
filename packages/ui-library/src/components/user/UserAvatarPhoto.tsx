/**
 * UserAvatarPhoto Component
 */

import React from 'react';
import { css } from '@emotion/react';
import { ThemeTokens, THEME_DEFAULTS } from '@quiet-space/core-theming';

export interface IUserAvatarPhotoProps {
  src?: string;
  name: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  theme?: ThemeTokens;
}

export class UserAvatarPhoto extends React.Component<IUserAvatarPhotoProps> {
  render() {
    const { src, name, size = 'md', className, theme } = this.props;
    const themeTyped = (theme || THEME_DEFAULTS) as ThemeTokens;

    const sizeMap = { sm: 32, md: 48, lg: 64 };
    const dimensions = sizeMap[size];

    const styles = css`
      width: ${dimensions}px;
      height: ${dimensions}px;
      border-radius: ${themeTyped.radius.md};
      background: ${themeTyped.colors.background.secondary};
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 600;
      color: ${themeTyped.colors.text.primary};
    `;

    return (
      <div className={className} css={styles}>
        {src ? (
          <img src={src} alt={name} style={{ width: dimensions, height: dimensions }} />
        ) : (
          name.charAt(0).toUpperCase()
        )}
      </div>
    );
  }
}

export default UserAvatarPhoto;
