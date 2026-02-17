/**
 * User Query Item Component
 * 
 * Enterprise-grade class-based component for displaying user query items
 * with comprehensive theme integration, responsive design, and animations.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

/** @jsxImportSource @emotion/react */

import React, { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/react';
import {
  getSpacing,
  getThemeColor,
  getRadius,
  getShadow,
  getTransition
} from '../../../styles/utils';

// Import decoupled components
import { UserAvatarPhoto } from '../UserAvatarPhoto/UserAvatarPhoto';
import { UserDetails } from '../UserDetails/UserDetails';

/**
 * User data interface for UserQueryItem
 */
export interface UserResponse {
  id: string;
  username?: string;
  name?: string;
  email?: string;
  avatar?: string;
}

/**
 * User profile response interface
 */
export interface UserProfileResponse {
  id: string;
  name: string;
  email: string;
  username?: string;
  avatar?: string;
}

/**
 * Mouse event function type
 */
export type MouseEventFn = (event: React.MouseEvent) => void;

/**
 * User Query Item Component Props
 */
export interface IUserQueryItemProps {
  /** User data to be displayed in item */
  data: UserResponse;

  /** Whether to display the follow toggle button */
  hasFollowToggle?: boolean;

  /** Optional function to handle item click events */
  handleItemClick?: MouseEventFn;

  /** Optional children to render alongside the user info */
  children?: ReactNode;

  /** CSS class name */
  className?: string;

  /** Test ID for testing */
  testId?: string;
}

/**
 * User Query Item Component State
 */
export interface IUserQueryItemState {
  /** Currently signed-in user */
  signedUser?: UserProfileResponse;

  /** Loading state */
  isLoading?: boolean;

  /** Error state */
  hasError?: boolean;

  /** Error information */
  error?: Error | null;
}

/**
 * User Query Item Component Class
 * 
 * Displays a user query item with avatar, details, and optional follow toggle.
 * Follows enterprise patterns with theme integration and accessibility support.
 */
export class UserQueryItem extends PureComponent<IUserQueryItemProps, IUserQueryItemState> {

  constructor(props: IUserQueryItemProps) {
    super(props);
    this.state = {
      signedUser: {
        id: 'current-user',
        name: 'Current User',
        email: 'current@example.com'
      },
      isLoading: false,
      hasError: false,
      error: null
    };
  }

  /**
   * Handle click event to navigate to user profile
   */
  private handleClick = (event: React.MouseEvent): void => {
    event.preventDefault();
    event.stopPropagation();

    const { data, handleItemClick } = this.props;
    const { signedUser } = this.state;

    if (!signedUser) return;

    if (data.id === signedUser.id) {
      // Prevent navigating to own profile
      return;
    }

    // Invoke custom click handler if provided
    if (handleItemClick) {
      handleItemClick(event);
    }

    // Navigate to user profile (in real implementation, this would use router)
    // For now, using window.location as fallback
    window.location.href = `/profile/${data.id}`;
  };

  /**
   * Handle keyboard events for accessibility
   */
  private handleKeyDown = (event: React.KeyboardEvent): void => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      this.handleClick(event as any);
    }
  };

  /**
   * Get container styles based on state
   */
  private getContainerStyles = () => {
    const { data } = this.props;
    const { signedUser } = this.state;

    const baseStyles = css`
      display: flex;
      flex-direction: column;
      gap: ${getSpacing(undefined, 1)};
      padding: ${getSpacing(undefined, 1.5)};
      background-color: ${getThemeColor(undefined, 'background.primary')};
      border-radius: ${getRadius(undefined, 'md')};
      border: 1px solid ${getThemeColor(undefined, 'border.light')};
      transition: all ${getTransition(undefined, 'fast')};
      cursor: pointer;
      position: relative;

      &:hover {
        border-color: ${getThemeColor(undefined, 'border.medium')};
        box-shadow: ${getShadow(undefined, 'sm')};
        transform: translateY(-2px);
      }

      &:active {
        transform: translateY(0);
      }

      @media (max-width: 768px) {
        padding: ${getSpacing(undefined, 1)};
        gap: ${getSpacing(undefined, 0.75)};
      }
    `;

    // Add disabled styles for own profile
    if (signedUser && data.id === signedUser.id) {
      return css`
        ${baseStyles}
        opacity: 0.6;
        cursor: not-allowed;
        pointer-events: none;

        &:hover {
          transform: none;
          box-shadow: none;
          border-color: ${getThemeColor(undefined, 'border.light')};
        }
      `;
    }

    return baseStyles;
  };

  /**
   * Render loading state
   */
  private renderLoading = () => (
    <div css={css`
      display: flex;
      justify-content: center;
      align-items: center;
      padding: ${getSpacing(undefined, 2)};
      color: ${getThemeColor(undefined, 'text.secondary')};
      font-style: italic;
    `}>
      Loading...
    </div>
  );

  /**
   * Render main content
   */
  override render(): React.ReactNode {
    const { data, children, className, testId } = this.props;
    const { signedUser } = this.state;

    // Show loading state if no signed user
    if (!signedUser) {
      return this.renderLoading();
    }

    return (
      <div
        css={this.getContainerStyles()}
        className={`user-query-item ${className || ''}`}
        onClick={this.handleClick}
        onKeyDown={this.handleKeyDown}
        role="button"
        tabIndex={0}
        aria-label={`View profile for ${data.username || data.name}`}
        data-testid={testId || `user-query-item-${data.id}`}
      >
        <div css={css`
          display: flex;
          justify-content: center;
          align-items: center;
          margin-bottom: ${getSpacing(undefined, 1)};
        `}>
          <UserAvatarPhoto userId={data.id} />
        </div>

        <div css={css`
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: ${getSpacing(undefined, 0.5)};
        `}>
          <UserDetails scale={4} user={data} />
        </div>

        {children && (
          <div className="user-query-item-children">
            {children}
          </div>
        )}
      </div>
    );
  }
}

export default UserQueryItem;
