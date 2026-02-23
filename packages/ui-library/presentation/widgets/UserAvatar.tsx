/**
 * Enterprise User Avatar Component.
 *
 * Reusable avatar component used across multiple features.
 * Provides consistent avatar display with fallback to initials.
 * Enhanced with composable theme system and responsive design.
 *
 * Converted from functional component to class-based architecture
 * following enterprise patterns with @emotion/css styling.
 */

import {cx} from '@emotion/css';
import {BaseClassComponent, IBaseComponentState} from '../../components/base/BaseClassComponent';
import type {ThemeTokens} from '@quiet-space/core-theming/src/tokens';
import type {IUserAvatarProps, IUserAvatarState} from './interfaces/IUserAvatar';
import {
  createUserAvatarContainerStyles,
  createUserAvatarFallbackStyles,
  createUserAvatarImageStyles,
  createUserAvatarInitialsStyles
} from './styles/UserAvatar.styles';
import React from "react";

/**
 * Extended props interface for backward compatibility
 */
interface IUserAvatarExtendedProps extends IUserAvatarProps {
  /** Additional className for styling */
  className?: string;
  /** Test ID for testing */
  testId?: string;
  /** Theme object for styling - REQUIRED for enterprise consistency */
  theme: ThemeTokens;
}

/**
 * Extended state interface for UserAvatar component
 */
interface IUserAvatarExtendedState extends IUserAvatarState, IBaseComponentState {
  /** Additional state properties if needed */
}

/**
 * Enterprise User Avatar Component
 *
 * A reusable avatar component that follows the enterprise architecture patterns.
 * Features proper decoupling, BaseClassComponent inheritance, and Emotion CSS styling.
 * Converted from functional component to class-based architecture.
 *
 * @author QuietSpace UI Library
 * @version 2.0.0 - Class-based enterprise refactor
 */
export class UserAvatar extends BaseClassComponent<IUserAvatarExtendedProps, IUserAvatarExtendedState> {
  static displayName = 'UserAvatar';

  static defaultProps: Partial<IUserAvatarExtendedProps> = {
    size: 40,
    variant: 'circle',
    responsive: true
  };

  protected override getInitialState(): Partial<IUserAvatarExtendedState> {
    return {
      mounted: false,
      imageLoading: false,
      imageError: false,
      error: null
    };
  }

  protected override onMount(): void {
    super.onMount();
    this.safeSetState({ mounted: true });
  }

  /**
   * Handle avatar click with proper error handling
   */
  private handleAvatarClick = (): void => {
    const { onClick } = this.props;

    if (onClick) {
      try {
        onClick();
      } catch (error) {
        console.error('Avatar click handler failed:', error);
        this.safeSetState({ error: error as Error });
      }
    }
  };

  /**
   * Handle keyboard events for accessibility
   */
  private handleKeyDown = (event: React.KeyboardEvent): void => {
    const { onClick } = this.props;

    if (onClick && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault();
      try {
        onClick();
      } catch (error) {
        console.error('Avatar keyboard handler failed:', error);
        this.safeSetState({ error: error as Error });
      }
    }
  };

  /**
   * Get user initials for fallback display
   */
  private getInitials = (): string => {
    const { user } = this.props;
    const names = user.getDisplayName().split(' ');
    return names.map(name => name.charAt(0).toUpperCase()).join('');
  };

  /**
   * Get avatar URL from user entity
   */
  private getAvatarUrl = (): string | null => {
    const { user } = this.props;
    if (user.hasAvatar()) {
      return user.avatar;
    }
    return null;
  };

  /**
   * Handle image load error
   */
  private handleImageError = (): void => {
    this.safeSetState({ imageError: true, imageLoading: false });
  };

  /**
   * Handle image load success
   */
  private handleImageLoad = (): void => {
    this.safeSetState({ imageLoading: false, imageError: false });
  };

  /**
   * Render fallback initials when image fails to load
   */
  private renderFallback = (): React.ReactNode => {
    const { theme, size = 40, responsive = true } = this.props;
    const initials = this.getInitials();

    return (
      <div className={createUserAvatarFallbackStyles(theme, size, responsive)}>
        {initials}
      </div>
    );
  };

  /**
   * Render avatar image with error handling
   */
  private renderImage = (): React.ReactNode => {
    const { theme, size = 40, responsive = true } = this.props;
    const avatarUrl = this.getAvatarUrl();
    const { imageError } = this.state;

    if (!avatarUrl || imageError) {
      return this.renderFallback();
    }

    return (
      <img
        src={avatarUrl}
        alt={`${this.props.user.getDisplayName()}'s avatar`}
        className={createUserAvatarImageStyles(theme, responsive)}
        onLoad={this.handleImageLoad}
        onError={this.handleImageError}
      />
    );
  };

  /**
   * Render initials when no image is available
   */
  private renderInitials = (): React.ReactNode => {
    const { theme, size = 40, responsive = true } = this.props;
    const initials = this.getInitials();

    return (
      <div className={createUserAvatarInitialsStyles(theme, size, responsive)}>
        {initials}
      </div>
    );
  };

  protected override renderContent(): React.ReactNode {
    const {
      user,
      size = 40,
      onClick,
      className,
      variant = 'circle',
      responsive = true,
      testId = 'user-avatar',
      theme,
      children
    } = this.props;

    const { imageError } = this.state;
    const hasOnClick = !!onClick;
    const hasAvatar = user.hasAvatar() && !imageError;

    const containerStyles = createUserAvatarContainerStyles(
      theme,
      size,
      variant,
      responsive,
      hasOnClick
    );

    return (
      <div
        className={cx(containerStyles, className)}
        onClick={this.handleAvatarClick}
        onKeyDown={this.handleKeyDown}
        title={`${user.getDisplayName()}'s avatar`}
        role={hasOnClick ? 'button' : 'img'}
        tabIndex={hasOnClick ? 0 : -1}
        data-testid={testId}
        aria-label={`${user.getDisplayName()}'s avatar`}
      >
        {hasAvatar ? (
          this.renderImage()
        ) : (
          this.renderInitials()
        )}

        {children}
      </div>
    );
  }
}

export default UserAvatar;
