/**
 * UserAvatar Component - Pure UI Component
 * 
 * Pure avatar component that renders user avatars without internal state management.
 * All business logic is handled by UserAvatarContainer.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0 - Pure Component Pattern
 */

import React, { PureComponent, ReactNode } from 'react';
import { cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import {
  userAvatarContainerStyles,
  userAvatarImageStyles,
  userAvatarResponsiveStyles,
  userAvatarTextStyles
} from './styles';

/**
 * User interface for avatar component
 */
export interface User {
  firstName?: string;
  lastName?: string;
  username?: string;
  avatar?: string;
  avatarBackgroundColor?: string;
  avatarTextColor?: string;
  isOnline?: boolean;
  isAway?: boolean;
}

/**
 * UserAvatar component props interface
 */
export interface IUserAvatarProps {
  /** User entity containing avatar data and display information */
  user: User;
  /** Avatar size in pixels - defaults to 40px */
  size?: number;
  /** Click handler for avatar interactions */
  onClick?: () => void;
  /** Additional CSS classes for styling */
  className?: string;
  /** Visual variant for avatar display */
  variant?: 'default' | 'circle' | 'square';
  /** Enable responsive sizing for mobile devices */
  responsive?: boolean;
  /** Test ID for testing infrastructure */
  testId?: string;
  /** Theme tokens injection - REQUIRED for enterprise consistency */
  theme?: ThemeTokens;
  /** Child elements for additional content */
  children?: ReactNode;

  // Container-managed props
  /** Component mounted state from container */
  mounted?: boolean;
  /** Image loading status from container */
  imageLoading?: boolean;
  /** Image load error status from container */
  imageError?: boolean;
  /** Image load handler from container */
  onImageLoad?: () => void;
  /** Image error handler from container */
  onImageError?: () => void;
}

/**
 * Pure UserAvatar Component
 * 
 * Renders user avatar UI without internal state management.
 * All business logic is handled by UserAvatarContainer.
 */
class UserAvatar extends PureComponent<IUserAvatarProps> {

  static defaultProps: Partial<IUserAvatarProps> = {
    size: 40,
    variant: 'default',
    responsive: false,
    mounted: false,
    imageLoading: false,
    imageError: false,
    testId: 'user-avatar',
    className: '',
  };

  /**
   * Convert numeric size to size variant string
   */
  private getSizeVariant = (size: number): 'xs' | 'sm' | 'md' | 'lg' | 'xl' => {
    if (size <= 24) return 'xs';
    if (size <= 32) return 'sm';
    if (size <= 40) return 'md';
    if (size <= 48) return 'lg';
    return 'xl';
  };

  /**
   * Generate user initials for fallback display
   */
  private generateInitials = (user: User): string => {
    if (!user) return '?';

    const { firstName, lastName, username } = user;

    if (firstName && lastName) {
      return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
    }

    if (firstName) {
      return firstName.charAt(0).toUpperCase();
    }

    if (lastName) {
      return lastName.charAt(0).toUpperCase();
    }

    if (username) {
      return username.charAt(0).toUpperCase();
    }

    return '?';
  };

  /**
   * Render component
   */
  override render(): ReactNode {
    const {
      user,
      size = 40,
      onClick,
      className,
      variant = 'default',
      responsive = false,
      testId,
      theme,
      children,
      mounted = false,
      imageLoading = false,
      imageError = false,
      onImageLoad,
      onImageError,
      ...restProps
    } = this.props;

    if (!theme) {
      throw new Error('UserAvatar component requires a theme prop');
    }

    if (!mounted) {
      return (
        <div className={cx('user-avatar-loading', className)} data-testid={testId}>
          <div className="loading-placeholder">...</div>
        </div>
      );
    }

    if (!user) {
      return (
        <div className={cx('user-avatar-error', className)} data-testid={testId}>
          <div className="error-placeholder">!</div>
        </div>
      );
    }

    const hasImage = !!(user.avatar && !imageError);
    const sizeVariant = this.getSizeVariant(size);
    const initials = this.generateInitials(user);
    const backgroundColor = user.avatarBackgroundColor || '#3b82f6';
    const textColor = user.avatarTextColor || '#ffffff';

    return (
      <div
        className={cx(
          userAvatarContainerStyles(theme, sizeVariant),
          responsive && userAvatarResponsiveStyles(theme),
          className
        )}
        data-testid={testId}
        onClick={onClick}
        {...restProps}
      >
        {imageLoading ? (
          <div className="avatar-loading">
            <div className="loading-spinner">⏳</div>
          </div>
        ) : hasImage ? (
          <img
            src={user.avatar}
            alt={`${user.firstName || user.username} avatar`}
            className={userAvatarImageStyles(theme, sizeVariant)}
            onLoad={onImageLoad}
            onError={onImageError}
          />
        ) : (
          <div
            className={userAvatarTextStyles(theme, sizeVariant)}
            style={{
              backgroundColor,
              color: textColor,
              width: size,
              height: size,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: variant === 'circle' ? '50%' : '8px',
              fontSize: size * 0.4,
              fontWeight: 'bold'
            }}
          >
            {initials}
          </div>
        )}

        {children && (
          <div className="avatar-children">
            {children}
          </div>
        )}

        {/* Status indicator */}
        {user.isOnline && (
          <div className="avatar-status-indicator online" />
        )}

        {user.isAway && (
          <div className="avatar-status-indicator away" />
        )}
      </div>
    );
  }
}

export default UserAvatar;
