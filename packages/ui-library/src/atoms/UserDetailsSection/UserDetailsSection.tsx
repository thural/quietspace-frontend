/** @jsx jsx */
import { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';

import type { IUserDetailsData, IUserDetailsSectionProps } from './interfaces/IUserDetailsSection';

/**
 * UserDetailsSection component state
 */
interface IUserDetailsSectionState {
  isBioExpanded: boolean;
}

/**
 * Unified UserDetailsSection Component
 * 
 * Revolutionary atomic user details section component with all capabilities
 * for maximum flexibility and reusability.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */
export class UserDetailsSection extends PureComponent<IUserDetailsSectionProps, IUserDetailsSectionState> {
  // State for bio expansion
  public state = {
    isBioExpanded: false
  };

  public override render(): ReactNode {
    const { 
      user, 
      variant = 'default', 
      size = 'md',
      showAvatar = true,
      showUsername = true,
      showBio = true,
      showVerification = true,
      showFollowers = true,
      maxBioLines = 4,
      showBioExpansion = true,
      hasError = false,
      errorMessage,
      isLoading = false,
      onAvatarClick,
      onUsernameClick,
      onBioClick,
      onFollowClick,
      onMessageClick,
      className,
      testId,
      theme 
    } = this.props;

    if (hasError) {
      return this.renderError(errorMessage || 'An error occurred');
    }

    if (isLoading) {
      return this.renderLoading();
    }

    return (
      <div
        className={css`
          display: flex;
          flex-direction: column;
          gap: ${this.getSpacing(variant, size)};
          padding: ${this.getPadding(variant, size)};
          background: ${theme.colors.backgroundPrimary};
          border-radius: ${theme.radiusMd};
          border: 1px solid ${theme.colors.borderLight};
          transition: all 0.2s ease;
          
          ${className || ''}
        `}
        data-testid={testId}
        data-component="UserDetailsSection"
        data-username={user.username}
        onKeyDown={this.handleKeyDown}
      >
        {/* Header Section */}
        {this.renderHeader(user, variant, size, showAvatar, showUsername, showVerification, onAvatarClick, onUsernameClick)}

        {/* Bio Section */}
        {showBio && this.renderBio(user, variant, maxBioLines, showBioExpansion, onBioClick)}

        {/* Stats Section */}
        {showFollowers && this.renderStats(user, variant, onFollowClick, onMessageClick)}
      </div>
    );
  }

  /**
   * Render header section with avatar and username
   */
  private renderHeader = (
    user: IUserDetailsSectionProps['user'],
    variant: string,
    size: string,
    showAvatar: boolean,
    showUsername: boolean,
    showVerification: boolean,
    onAvatarClick?: (user: IUserDetailsData) => void,
    onUsernameClick?: (user: IUserDetailsData) => void
  ): ReactNode => {
    const { theme } = this.props;

    return (
      <div className={css`
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: ${theme.spacingMd};
      `}>
        <div className={css`
          display: flex;
          align-items: center;
          gap: ${theme.spacingSm};
          flex: 1;
          min-width: 0;
        `}>
          {showAvatar && this.renderAvatar(user, variant, onAvatarClick)}

          {showUsername && this.renderUsername(user, variant, showVerification, onUsernameClick)}
        </div>

        {/* Action buttons */}
        <div className={css`
          display: flex;
          align-items: center;
          gap: ${theme.spacingSm};
        `}>
          {this.renderActionButtons(user, variant)}
        </div>
      </div>
    );
  };

  /**
   * Render avatar
   */
  private renderAvatar = (
    user: IUserDetailsSectionProps['user'],
    variant: string,
    onAvatarClick?: (user: IUserDetailsData) => void
  ): ReactNode => {
    const { theme } = this.props;

    return (
      <div
        className={css`
          width: ${this.getAvatarSize(variant)};
          height: ${this.getAvatarSize(variant)};
          background: ${user.avatar ? 'none' : theme.colorsBrand500};
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: 500;
          font-size: ${this.getAvatarFontSize(variant)};
          flex-shrink: 0;
          overflow: hidden;
          cursor: ${onAvatarClick ? 'pointer' : 'default'};
          transition: all 0.2s ease;
          border: 2px solid ${theme.colorsBorderLight};
          
          ${user.avatar ? `
            background-image: url(${user.avatar});
            background-size: cover;
            background-position: center;
          ` : ''}
          
          ${onAvatarClick ? `
            &:hover {
              transform: scale(1.05);
              border-color: ${theme.colorsBrand500};
            }
          ` : ''}
        `}
        onClick={() => onAvatarClick?.(user)}
        data-testid="user-avatar"
      >
        {!user.avatar && this.getInitials(user.username)}
      </div>
    );
  };

  /**
   * Render username
   */
  private renderUsername = (
    user: IUserDetailsSectionProps['user'],
    variant: string,
    showVerification: boolean,
    onUsernameClick?: (user: IUserDetailsData) => void
  ): ReactNode => {
    const { theme } = this.props;

    return (
      <div className={css`
        display: flex;
        flex-direction: column;
        min-width: 0;
      `}>
        <div className={css`
          display: flex;
          align-items: center;
          gap: ${theme.spacingXs};
        `}>
          <span
            className={css`
              color: ${theme.colorsTextPrimary};
              font-weight: 600;
              font-size: ${this.getUsernameFontSize(variant)};
              white-space: nowrap;
              overflow: hidden;
              text-overflow: ellipsis;
              cursor: ${onUsernameClick ? 'pointer' : 'default'};
              transition: color 0.2s ease;
              
              ${onUsernameClick ? `
                &:hover {
                  color: ${theme.colorsBrand500};
                }
              ` : ''}
            `}
            onClick={() => onUsernameClick?.(user)}
            data-testid="user-username"
          >
            {user.username}
          </span>
          
          {showVerification && user.isVerified && (
            <span className={css`
              color: ${theme.colorsBrand500};
              font-size: 12px;
            `}>
              ✓
            </span>
          )}
        </div>
        
        {user.email && (
          <span className={css`
            color: ${theme.colorsTextSecondary};
            font-size: 14px;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
          `}>
            {user.email}
          </span>
        )}
      </div>
    );
  };

  /**
   * Render action buttons
   */
  private renderActionButtons = (
    user: IUserDetailsSectionProps['user'],
    variant: string
  ): ReactNode => {
    const { theme, onFollowClick, onMessageClick } = this.props;

    return (
      <div className={css`
        display: flex;
        align-items: center;
        gap: ${theme.spacingXs};
      `}>
        {onFollowClick && (
          <button
            onClick={() => onFollowClick(user)}
            className={css`
              display: flex;
              align-items: center;
              justify-content: center;
              padding: ${theme.spacingXs} ${theme.spacingSm};
              border: 1px solid ${theme.colorsBrand500};
              border-radius: ${theme.radiusSm};
              background: transparent;
              color: ${theme.colorsBrand500};
              cursor: pointer;
              transition: all 0.2s ease;
              font-size: 14px;
              font-weight: 500;
              
              &:hover {
                background: ${theme.colorsBrand500};
                color: white;
              }
              
              &:focus-visible {
                outline: 2px solid ${theme.colorsBrand500};
                outline-offset: 2px;
              }
            `}
            data-testid="follow-button"
            aria-label={`Follow ${user.username}`}
          >
            Follow
          </button>
        )}
        
        {onMessageClick && (
          <button
            onClick={() => onMessageClick(user)}
            className={css`
              display: flex;
              align-items: center;
              justify-content: center;
              width: 32px;
              height: 32px;
              border: 1px solid ${theme.colorsBorderMedium};
              border-radius: ${theme.radiusSm};
              background: transparent;
              color: ${theme.colorsTextSecondary};
              cursor: pointer;
              transition: all 0.2s ease;
              
              &:hover {
                background: ${theme.colorsBackgroundSecondary};
                color: ${theme.colorsTextPrimary};
                border-color: ${theme.colorsBorderDark};
              }
              
              &:focus-visible {
                outline: 2px solid ${theme.colorsBrand500};
                outline-offset: 2px;
              }
            `}
            data-testid="message-button"
            aria-label={`Message ${user.username}`}
          >
            💬
          </button>
        )}
      </div>
    );
  };

  /**
   * Render bio section
   */
  private renderBio = (
    user: IUserDetailsSectionProps['user'],
    variant: string,
    maxBioLines: number,
    showBioExpansion: boolean,
    onBioClick?: (user: IUserDetailsData) => void
  ): ReactNode => {
    const { theme } = this.props;
    const bio = user.bio || user.settings?.bio;

    if (!bio) return null;

    const shouldShowExpandButton = bio.length > 100;
    const isExpanded = this.state.isBioExpanded;

    return (
      <div className={css`
        margin-top: ${theme.spacingSm};
      `}>
        <div
          className={css`
            color: ${theme.colorsTextSecondary};
            line-height: 1.6;
            white-space: pre-wrap;
            cursor: ${onBioClick ? 'pointer' : 'default'};
            display: -webkit-box;
            ${!isExpanded && maxBioLines ? css`
              -webkit-line-clamp: ${maxBioLines};
              -webkit-box-orient: vertical;
              overflow: hidden;
            ` : css`
              -webkit-line-clamp: unset;
            `}
            
            ${onBioClick ? `
              &:hover {
                color: ${theme.colorsTextPrimary};
              }
            ` : ''}
          `}
          onClick={() => onBioClick?.(user)}
          data-testid="user-bio"
        >
          {bio}
        </div>
        
        {shouldShowExpandButton && showBioExpansion && (
          <button
            onClick={this.toggleBioExpansion}
            className={css`
              background: none;
              border: none;
              color: ${theme.colorsBrand500};
              font-size: 14px;
              cursor: pointer;
              padding: ${theme.spacingXs} 0;
              margin-top: ${theme.spacingXs};
              text-decoration: underline;
              transition: color 0.2s ease;
              
              &:hover {
                color: ${theme.colorsBrand600};
              }
              
              &:focus {
                outline: 2px solid ${theme.colorsBrand500};
                outline-offset: 2px;
              }
            `}
            data-testid="bio-expand-button"
            aria-expanded={isExpanded}
            aria-label={isExpanded ? 'Collapse bio' : 'Expand bio'}
          >
            {isExpanded ? 'Show less' : 'Show more'}
          </button>
        )}
      </div>
    );
  };

  /**
   * Render stats section
   */
  private renderStats = (
    user: IUserDetailsSectionProps['user'],
    variant: string,
    onFollowClick?: (user: IUserDetailsData) => void,
    onMessageClick?: (user: IUserDetailsData) => void
  ): ReactNode => {
    const { theme } = this.props;

    return (
      <div className={css`
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: ${theme.spacingMd};
        margin-top: ${theme.spacingSm};
        padding-top: ${theme.spacingSm};
        border-top: 1px solid ${theme.colorsBorderLight};
      `}>
        <div className={css`
          display: flex;
          align-items: center;
          gap: ${theme.spacingMd};
        `}>
          <div className={css`
            display: flex;
            align-items: center;
            gap: ${theme.spacingXs};
          `}>
            <span className={css`
              color: ${theme.colorsTextPrimary};
              font-weight: 600;
              font-size: ${this.getStatsFontSize(variant)};
            `}>
              {user.followersCount || 0}
            </span>
            <span className={css`
              color: ${theme.colorsTextSecondary};
              font-size: 14px;
            `}>
              followers
            </span>
          </div>
        </div>

        {/* Quick actions */}
        <div className={css`
          display: flex;
          align-items: center;
          gap: ${theme.spacingXs};
        `}>
          {onFollowClick && (
            <button
              onClick={() => onFollowClick(user)}
              className={css`
                display: flex;
                align-items: center;
                justify-content: center;
                padding: ${theme.spacingXs} ${theme.spacingSm};
                border: none;
                border-radius: ${theme.radiusSm};
                background: ${theme.colorsBrand500};
                color: white;
                cursor: pointer;
                transition: all 0.2s ease;
                font-size: 14px;
                font-weight: 500;
                
                &:hover {
                  background: ${theme.colorsBrand600};
                }
                
                &:focus-visible {
                  outline: 2px solid ${theme.colorsBrand500};
                  outline-offset: 2px;
                }
              `}
              data-testid="quick-follow-button"
              aria-label={`Follow ${user.username}`}
            >
              Follow
            </button>
          )}
          
          {onMessageClick && (
            <button
              onClick={() => onMessageClick(user)}
              className={css`
                display: flex;
                align-items: center;
                justify-content: center;
                width: 28px;
                height: 28px;
                border: 1px solid ${theme.colorsBorderMedium};
                border-radius: ${theme.radiusSm};
                background: transparent;
                color: ${theme.colorsTextSecondary};
                cursor: pointer;
                transition: all 0.2s ease;
                
                &:hover {
                  background: ${theme.colorsBackgroundSecondary};
                  color: ${theme.colorsTextPrimary};
                }
                
                &:focus-visible {
                  outline: 2px solid ${theme.colorsBrand500};
                  outline-offset: 2px;
                }
              `}
              data-testid="quick-message-button"
              aria-label={`Message ${user.username}`}
            >
              💬
            </button>
          )}
        </div>
      </div>
    );
  };

  /**
   * Render loading state
   */
  private renderLoading = (): ReactNode => {
    const { theme } = this.props;

    return (
      <div className={css`
        display: flex;
        flex-direction: column;
        gap: ${theme.spacingMd};
        padding: ${theme.spacingLg};
        background: ${theme.colorsBackgroundPrimary};
        border-radius: ${theme.radiusMd};
        border: 1px solid ${theme.colorsBorderLight};
      `}>
        {/* Loading skeleton */}
        <div className={css`
          display: flex;
          align-items: center;
          gap: ${theme.spacingSm};
        `}>
          <div className={css`
            width: 48px;
            height: 48px;
            background: ${theme.colorsBackgroundSecondary};
            border-radius: 50%;
            animation: pulse 2s infinite;
          `} />
          <div className={css`
            flex: 1;
            display: flex;
            flex-direction: column;
            gap: ${theme.spacingXs};
          `}>
            <div className={css`
              height: 16px;
              background: ${theme.colorsBackgroundSecondary};
              border-radius: ${theme.radiusSm};
              animation: pulse 2s infinite;
              width: 120px;
            `} />
            <div className={css`
              height: 12px;
              background: ${theme.colorsBackgroundSecondary};
              border-radius: ${theme.radiusSm};
              animation: pulse 2s infinite;
              width: 80px;
            `} />
          </div>
        </div>
        
        <div className={css`
          height: 60px;
          background: ${theme.colorsBackgroundSecondary};
          border-radius: ${theme.radiusSm};
          animation: pulse 2s infinite;
        `} />
      </div>
    );
  };

  /**
   * Render error state
   */
  private renderError = (message: string): ReactNode => {
    const { theme } = this.props;

    return (
      <div
        className={css`
          display: flex;
          align-items: center;
          justify-content: center;
          min-height: 120px;
          background: #fee;
          color: #dc2626;
          border-radius: ${theme.radiusMd};
          padding: ${theme.spacingLg};
          border: 1px solid #fca5a5;
        `}
        data-testid="user-details-error"
      >
        <div className={css`
          text-align: center;
        `}>
          <h3 className={css`
            font-size: 18px;
            font-weight: 600;
            color: #dc2626;
            margin: 0 0 ${theme.spacingSm} 0;
          `}>🚨 User Details Error</h3>

          <p className={css`
            font-size: 16px;
            color: #dc2626;
            margin: 0 0 ${theme.spacingMd} 0;
            line-height: 1.6;
          `}>
            {message}
          </p>

          <button
            onClick={() => window.location.reload()}
            className={css`
              padding: ${theme.spacingSm} ${theme.spacingMd};
              background: #dc2626;
              color: white;
              border: none;
              border-radius: ${theme.radiusSm};
              font-size: 14px;
              font-weight: 500;
              cursor: pointer;
              transition: all 0.2s ease;
              
              &:hover {
                background: #b91c1c;
              }
            `}
          >
            🔄 Reload
          </button>
        </div>
      </div>
    );
  };

  /**
   * Handle keyboard navigation
   */
  private handleKeyDown = (e: React.KeyboardEvent): void => {
    const { user, onAvatarClick, onUsernameClick, onFollowClick, onMessageClick } = this.props;

    switch (e.key) {
      case 'a':
      case 'A':
        if (e.ctrlKey || e.metaKey) {
          e.preventDefault();
          onAvatarClick?.(user);
        }
        break;
      case 'u':
      case 'U':
        if (e.ctrlKey || e.metaKey) {
          e.preventDefault();
          onUsernameClick?.(user);
        }
        break;
      case 'f':
      case 'F':
        if (e.ctrlKey || e.metaKey) {
          e.preventDefault();
          onFollowClick?.(user);
        }
        break;
      case 'm':
      case 'M':
        if (e.ctrlKey || e.metaKey) {
          e.preventDefault();
          onMessageClick?.(user);
        }
        break;
    }
  };

  /**
   * Toggle bio expansion
   */
  private toggleBioExpansion = (): void => {
    this.setState(prevState => ({
      isBioExpanded: !prevState.isBioExpanded
    }));
  };

  /**
   * Helper methods
   */
  private getSpacing = (variant: string, size: string): string => {
    const { theme } = this.props;
    const sizeMap = {
      xs: theme.spacingXs,
      sm: theme.spacingSm,
      md: theme.spacingMd,
      lg: theme.spacingLg,
      xl: theme.spacingXl
    };

    const variantMap = {
      minimal: sizeMap[size as keyof typeof sizeMap],
      compact: sizeMap[size as keyof typeof sizeMap],
      default: sizeMap[size as keyof typeof sizeMap],
      detailed: theme.spacingLg
    };

    return variantMap[variant as keyof typeof variantMap] || variantMap.default;
  };

  private getPadding = (variant: string, size: string): string => {
    const { theme } = this.props;
    const sizeMap = {
      xs: theme.spacingSm,
      sm: theme.spacingMd,
      md: theme.spacingLg,
      lg: theme.spacingXl,
      xl: theme.spacing2xl
    };

    const variantMap = {
      minimal: sizeMap[size as keyof typeof sizeMap],
      compact: sizeMap[size as keyof typeof sizeMap],
      default: sizeMap[size as keyof typeof sizeMap],
      detailed: theme.spacingXl
    };

    return variantMap[variant as keyof typeof variantMap] || variantMap.default;
  };

  private getAvatarSize = (variant: string): string => {
    const variantMap = {
      minimal: '32px',
      compact: '40px',
      default: '48px',
      detailed: '56px'
    };
    return variantMap[variant as keyof typeof variantMap] || variantMap.default;
  };

  private getAvatarFontSize = (variant: string): string => {
    const variantMap = {
      minimal: '12px',
      compact: '14px',
      default: '16px',
      detailed: '18px'
    };
    return variantMap[variant as keyof typeof variantMap] || variantMap.default;
  };

  private getUsernameFontSize = (variant: string): string => {
    const variantMap = {
      minimal: '14px',
      compact: '16px',
      default: '18px',
      detailed: '20px'
    };
    return variantMap[variant as keyof typeof variantMap] || variantMap.default;
  };

  private getStatsFontSize = (variant: string): string => {
    const variantMap = {
      minimal: '12px',
      compact: '13px',
      default: '14px',
      detailed: '15px'
    };
    return variantMap[variant as keyof typeof variantMap] || variantMap.default;
  };

  private getInitials = (username: string): string => {
    return username
      .split(' ')
      .map(word => word.charAt(0).toUpperCase())
      .slice(0, 2)
      .join('');
  };
}

export default UserDetailsSection;
