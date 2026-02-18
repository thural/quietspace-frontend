/**
 * UserCard Component
 * 
 * Enterprise user card component following atomic design principles.
 * Separated concerns: component logic, styling, and interfaces.
 */

import React from 'react';
import { IUserCardProps, IUserCardState } from './interfaces/IUserCard';
import {
  cardContainerStyles,
  avatarContainerStyles,
  avatarPlaceholderStyles,
  userInfoContainerStyles,
  userNameStyles,
  userSubtitleStyles,
  statusIndicatorStyles
} from './styles/UserCard.styles';

/**
 * UserCard Component
 */
export class UserCard extends React.Component<IUserCardProps, IUserCardState> {
  constructor(props: IUserCardProps) {
    super(props);
    this.state = {
      isHovered: false,
      isFocused: false
    };
  }

  /**
   * Handle mouse enter
   */
  handleMouseEnter = () => {
    this.setState({ isHovered: true });
  };

  /**
   * Handle mouse leave
   */
  handleMouseLeave = () => {
    this.setState({ isHovered: false });
  };

  /**
   * Handle focus
   */
  handleFocus = () => {
    this.setState({ isFocused: true });
  };

  /**
   * Handle blur
   */
  handleBlur = () => {
    this.setState({ isFocused: false });
  };

  /**
   * Handle click
   */
  handleClick = () => {
    const { onClick } = this.props;
    if (onClick) {
      onClick();
    }
  };

  /**
   * Render component
   */
  render() {
    const {
      avatar,
      name,
      subtitle,
      status,
      variant = 'default',
      className,
      theme
    } = this.props;

    const { isHovered, isFocused } = this.state;

    return (
      <div
        className={className}
        css={cardContainerStyles(theme, variant, isHovered, isFocused)}
        onClick={this.handleClick}
        onMouseEnter={this.handleMouseEnter}
        onMouseLeave={this.handleMouseLeave}
        onFocus={this.handleFocus}
        onBlur={this.handleBlur}
        tabIndex={this.props.onClick ? 0 : -1}
      >
        {avatar && (
          <img
            src={avatar}
            alt={name}
            css={avatarContainerStyles(theme)}
          />
        )}

        {!avatar && (
          <div css={avatarPlaceholderStyles(theme)}>
            {name.charAt(0).toUpperCase()}
          </div>
        )}

        <div css={userInfoContainerStyles(theme)}>
          <div css={userNameStyles(theme)}>{name}</div>
          {subtitle && (
            <div css={userSubtitleStyles(theme)}>{subtitle}</div>
          )}
        </div>

        {status && (
          <div css={statusIndicatorStyles(theme, status)} />
        )}
      </div>
    );
  }
}

export default UserCard;

// Export interfaces for external access
export type { IUserCardProps, IUserCardState } from './interfaces/IUserCard';
