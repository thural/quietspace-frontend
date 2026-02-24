/**
 * UserAvatar Component
 * 
 * Enterprise-grade avatar component with theme integration, proper lifecycle
 * management, and SOLID principles compliance.
 * 
 * @author QuietSpace UI Library Team
 * @version 2.0.0
 * @since 2023-01-01
 * @example
 * ```tsx
 * <UserAvatar 
 *   src="https://example.com/avatar.jpg"
 *   name="John Doe"
 *   size="md"
 *   theme={theme}
 *   onClick={handleClick}
 * />
 * ```
 */

import React, { PureComponent, ReactNode } from 'react';
import { cx } from '@emotion/css';
import { BaseClassComponent } from '../base/BaseClassComponent';
import type { IUserAvatarSimpleProps, IUserAvatarSimpleState } from './interfaces/IUserAvatarSimple';
import {
  createUserAvatarSimpleContainerStyles,
  createUserAvatarSimpleImageStyles,
  createUserAvatarSimpleTextStyles
} from './styles/UserAvatarSimple.styles';

/**
 * Enterprise UserAvatar component with class-based architecture
 * and comprehensive theme integration.
 */
export class UserAvatar extends BaseClassComponent<IUserAvatarSimpleProps, IUserAvatarSimpleState> {
  // Static properties for enterprise patterns
  static defaultProps: Partial<IUserAvatarSimpleProps> = {
    size: 'md',
    alt: 'User avatar'
  };

  // Private properties with explicit types
  private readonly imageRef = React.createRef<HTMLImageElement>();

  /**
   * Get initial state for component
   * @returns {Partial<IUserAvatarSimpleState>} Initial state
   */
  protected getInitialState(): Partial<IUserAvatarSimpleState> {
    return {};
  }

  /**
   * Component mount lifecycle
   */
  protected onMount(): void {
    // Component mount logic
  }

  /**
   * Component unmount lifecycle
   */
  protected onUnmount(): void {
    // Cleanup if needed
  }

  /**
   * Handle image load error
   * @param {React.SyntheticEvent<HTMLImageElement>} event - Image error event
   */
  private handleImageError = (event: React.SyntheticEvent<HTMLImageElement>): void => {
    console.warn('UserAvatar image failed to load:', event.currentTarget.src);
    // Could implement fallback logic here
  };

  /**
   * Handle image load success
   * @param {React.SyntheticEvent<HTMLImageElement>} event - Image load event
   */
  private handleImageLoad = (event: React.SyntheticEvent<HTMLImageElement>): void => {
    // Could implement success logic here
  };

  /**
   * Generate initials from name
   * @param {string} name - User name
   * @returns {string} Initials (max 2 characters)
   */
  private generateInitials = (name: string): string => {
    if (!name) return '?';

    const parts = name.trim().split(' ');
    if (parts.length === 1) {
      return parts[0].charAt(0).toUpperCase();
    }

    return (
      parts[0].charAt(0).toUpperCase() +
      parts[parts.length - 1].charAt(0).toUpperCase()
    ).slice(0, 2);
  };

  /**
   * Render component content following enterprise patterns
   * @returns {ReactNode} Component content
   */
  protected override renderContent(): ReactNode {
    const {
      src,
      name,
      size = 'md',
      className,
      testId,
      id,
      onClick,
      style,
      alt,
      theme
    } = this.props;

    if (!theme) {
      throw new Error('UserAvatar component requires a theme prop');
    }

    const hasImage = !!src;
    const initials = this.generateInitials(name);

    // Create styles using enterprise theme integration
    const containerStyles = createUserAvatarSimpleContainerStyles(theme, size);
    const imageStyles = createUserAvatarSimpleImageStyles(theme, size);
    const textStyles = createUserAvatarSimpleTextStyles(theme, size);

    return (
      <div
        className={cx(containerStyles, className)}
        data-testid={testId}
        id={id}
        onClick={onClick}
        style={style}
        role="img"
        aria-label={alt || name}
      >
        {hasImage ? (
          <img
            ref={this.imageRef}
            src={src}
            alt={alt || name}
            className={imageStyles}
            onError={this.handleImageError}
            onLoad={this.handleImageLoad}
          />
        ) : (
          <span className={textStyles}>
            {initials}
          </span>
        )}
      </div>
    );
  }
}

export default UserAvatar;
