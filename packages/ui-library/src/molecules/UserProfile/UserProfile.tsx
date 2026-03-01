/** @jsx jsx */
/** @jsxFrag */
import * as React from 'react';
import type { ReactNode } from 'react';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { 
  IUserProfileProps, 
  IUserProfileState, 
  UserProfileUser,
  UserProfileAction,
  UserProfileSection
} from './interfaces/IUserProfile';
import {
  createUserProfileStyles,
  createResponsiveStyles,
  createUserProfileAnimations
} from './styles/UserProfile.styles';

/**
 * UserProfile Component
 * 
 * Enterprise-grade user profile component with theme integration
 * and responsive design. Follows class-based architecture
 * with proper error boundaries and lifecycle management.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */
class UserProfile extends React.PureComponent<IUserProfileProps, IUserProfileState> {
  static defaultProps: Partial<IUserProfileProps> = {
    variant: 'default',
    size: 'md',
    layout: 'card',
    bordered: false,
    disabled: false,
    readonly: false,
    loading: false,
    loadingMessage: 'Loading user profile...',
    showAvatar: true,
    showCoverImage: true,
    showBio: true,
    showStats: true,
    showSocialLinks: true,
    showActions: true,
    showSections: true,
    maxBioLength: 200,
    showVerificationBadge: true,
    showOnlineStatus: true,
    showLastActive: true,
    emptyMessage: 'No user data available',
    avatarSize: 'md',
    coverImageHeight: 200,
    ariaLive: 'polite'
  };

  private userProfileRef = React.createRef<HTMLDivElement>();

  constructor(props: IUserProfileProps) {
    super(props);
    
    this.state = {
      isMounted: false,
      user: props.user || props.defaultValue,
      loading: false,
      collapsedSections: new Set(),
      error: undefined
    };
  }

  /**
   * Component did mount - set up user profile
   */
  public override componentDidMount(): void {
    this.setState({ isMounted: true });
    document.addEventListener('keydown', this.handleDocumentKeydown);
  }

  /**
   * Component did update - handle prop changes
   */
  public override componentDidUpdate(prevProps: IUserProfileProps): void {
    const { user } = this.props;
    const { user: stateUser } = this.state;

    if (prevProps.user !== user) {
      this.setState({ user: user || undefined });
    }
  }

  /**
   * Component will unmount - clean up user profile
   */
  public override componentWillUnmount(): void {
    document.removeEventListener('keydown', this.handleDocumentKeydown);
  }

  /**
   * Handle document keydown
   */
  private handleDocumentKeydown = (e: KeyboardEvent): void => {
    const { disabled, readonly } = this.props;

    if (disabled || readonly) return;

    // Escape key clears selection
    if (e.key === 'Escape') {
      this.clearSelection();
    }
  };

  /**
   * Handle user click
   */
  private handleUserClick = (): void => {
    const { disabled, readonly, onUserClick } = this.props;
    const { user } = this.state;

    if (disabled || readonly || !user) return;

    onUserClick?.(user);
  };

  /**
   * Handle avatar click
   */
  private handleAvatarClick = (): void => {
    const { disabled, readonly, onAvatarClick } = this.props;
    const { user } = this.state;

    if (disabled || readonly || !user) return;

    onAvatarClick?.(user);
  };

  /**
   * Handle cover image click
   */
  private handleCoverImageClick = (): void => {
    const { disabled, readonly, onCoverImageClick } = this.props;
    const { user } = this.state;

    if (disabled || readonly || !user) return;

    onCoverImageClick?.(user);
  };

  /**
   * Handle action click
   */
  private handleActionClick = (action: UserProfileAction): void => {
    const { disabled, readonly, onActionClick } = this.props;

    if (disabled || readonly) return;

    if (action.onClick) {
      action.onClick();
    }

    onActionClick?.(action);
  };

  /**
   * Handle section toggle
   */
  private handleSectionToggle = (section: UserProfileSection): void => {
    const { disabled, readonly, onSectionToggle } = this.props;
    const { collapsedSections } = this.state;

    if (disabled || readonly) return;

    const newCollapsedSections = new Set(collapsedSections);
    
    if (newCollapsedSections.has(section.id)) {
      newCollapsedSections.delete(section.id);
    } else {
      newCollapsedSections.add(section.id);
    }

    this.setState({ collapsedSections: newCollapsedSections });
    onSectionToggle?.(section);
  };

  /**
   * Clear selection
   */
  private clearSelection = (): void => {
    this.setState({ collapsedSections: new Set() });
  };

  /**
   * Format timestamp
   */
  private formatTimestamp = (date: Date): string => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (days > 0) {
      return `${days} day${days !== 1 ? 's' : ''} ago`;
    } else if (hours > 0) {
      return `${hours} hour${hours !== 1 ? 's' : ''} ago`;
    } else if (minutes > 0) {
      return `${minutes} minute${minutes !== 1 ? 's' : ''} ago`;
    } else {
      return 'Just now';
    }
  };

  /**
   * Get user initials
   */
  private getUserInitials = (user: UserProfileUser): string => {
    if (user.firstName && user.lastName) {
      return `${user.firstName[0]}${user.lastName[0]}`.toUpperCase();
    } else if (user.firstName) {
      return user.firstName[0].toUpperCase();
    } else if (user.username) {
      return user.username[0].toUpperCase();
    } else {
      return 'U';
    }
  };

  /**
   * Get user display name
   */
  private getUserDisplayName = (user: UserProfileUser): string => {
    if (user.firstName && user.lastName) {
      return `${user.firstName} ${user.lastName}`;
    } else if (user.firstName) {
      return user.firstName;
    } else if (user.username) {
      return user.username;
    } else {
      return 'Unknown User';
    }
  };

  /**
   * Truncate bio
   */
  private truncateBio = (bio: string, maxLength: number): string => {
    if (bio.length <= maxLength) {
      return bio;
    }
    return bio.substring(0, maxLength).trim() + '...';
  };

  /**
   * Render user avatar
   */
  private renderUserAvatar = (user: UserProfileUser): ReactNode => {
    const { avatarRender, avatarSize, showVerificationBadge, showOnlineStatus } = this.props;

    if (avatarRender) {
      return avatarRender(user);
    }

    const sizeMap = {
      xs: 40,
      sm: 50,
      md: 80,
      lg: 100,
      xl: 120
    };

    const avatarSizeValue = sizeMap[avatarSize || 'md'];

    return (
      <div
        className="user-profile-avatar"
        onClick={this.handleAvatarClick}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            this.handleAvatarClick();
          }
        }}
      >
        {user.avatar ? (
          <img
            src={user.avatar}
            alt={this.getUserDisplayName(user)}
            className="user-profile-avatar-image"
            style={{ width: avatarSizeValue, height: avatarSizeValue }}
          />
        ) : (
          <div
            className="user-profile-avatar-placeholder"
            style={{ width: avatarSizeValue, height: avatarSizeValue }}
          >
            {this.getUserInitials(user)}
          </div>
        )}
        
        {showOnlineStatus && (
          <div
            className={`user-profile-online-status ${
              user.isOnline ? 'online' : user.lastActive ? 'away' : 'offline'
            }`}
            title={user.isOnline ? 'Online' : user.lastActive ? `Last active ${this.formatTimestamp(user.lastActive)}` : 'Offline'}
          />
        )}
        
        {showVerificationBadge && user.isVerified && (
          <div className="user-profile-verification-badge" title="Verified User">
            ✓
          </div>
        )}
      </div>
    );
  };

  /**
   * Render user cover image
   */
  private renderUserCoverImage = (user: UserProfileUser): ReactNode => {
    const { coverImageRender, coverImageHeight } = this.props;

    if (coverImageRender) {
      return coverImageRender(user);
    }

    return (
      <div
        className="user-profile-cover"
        onClick={this.handleCoverImageClick}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            this.handleCoverImageClick();
          }
        }}
      >
        {user.coverImage ? (
          <img
            src={user.coverImage}
            alt={`${this.getUserDisplayName(user)} cover`}
            className="user-profile-cover-image"
            style={{ height: coverImageHeight }}
          />
        ) : (
          <div
            className="user-profile-cover-image"
            style={{ height: coverImageHeight, background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}
          />
        )}
        
        <div className="user-profile-cover-overlay" />
      </div>
    );
  };

  /**
   * Render user bio
   */
  private renderUserBio = (user: UserProfileUser): ReactNode => {
    const { bioRender, maxBioLength } = this.props;

    if (bioRender) {
      return bioRender(user);
    }

    if (!user.bio) return null;

    return (
      <div className="user-profile-bio">
        <p className="user-profile-bio-text">
          {this.truncateBio(user.bio, maxBioLength || 200)}
        </p>
      </div>
    );
  };

  /**
   * Render user stats
   */
  private renderUserStats = (user: UserProfileUser): ReactNode => {
    const { statsRender } = this.props;

    if (statsRender) {
      return statsRender(user.stats || {});
    }

    if (!user.stats) return null;

    return (
      <div className="user-profile-stats">
        {user.stats.followers !== undefined && (
          <div className="user-profile-stat">
            <span className="user-profile-stat-value">{user.stats.followers.toLocaleString()}</span>
            <span className="user-profile-stat-label">Followers</span>
          </div>
        )}
        
        {user.stats.following !== undefined && (
          <div className="user-profile-stat">
            <span className="user-profile-stat-value">{user.stats.following.toLocaleString()}</span>
            <span className="user-profile-stat-label">Following</span>
          </div>
        )}
        
        {user.stats.posts !== undefined && (
          <div className="user-profile-stat">
            <span className="user-profile-stat-value">{user.stats.posts.toLocaleString()}</span>
            <span className="user-profile-stat-label">Posts</span>
          </div>
        )}
        
        {user.stats.likes !== undefined && (
          <div className="user-profile-stat">
            <span className="user-profile-stat-value">{user.stats.likes.toLocaleString()}</span>
            <span className="user-profile-stat-label">Likes</span>
          </div>
        )}
      </div>
    );
  };

  /**
   * Render social links
   */
  private renderSocialLinks = (user: UserProfileUser): ReactNode => {
    const { socialLinksRender } = this.props;

    if (socialLinksRender) {
      return socialLinksRender(user.socialLinks || {});
    }

    if (!user.socialLinks) return null;

    const socialIcons = {
      twitter: '🐦',
      linkedin: '💼',
      github: '🐙',
      instagram: '📷',
      facebook: '📘',
      youtube: '📺',
      website: '🌐'
    };

    return (
      <div className="user-profile-social-links">
        {Object.entries(user.socialLinks).map(([platform, url]) => {
          if (!url) return null;
          
          return (
            <a
              key={platform}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="user-profile-social-link"
              title={platform}
            >
              {socialIcons[platform as keyof typeof socialIcons] || '🔗'}
            </a>
          );
        })}
      </div>
    );
  };

  /**
   * Render actions
   */
  private renderActions = (actions: UserProfileAction[]): ReactNode => {
    const { actionsRender } = this.props;

    if (actionsRender) {
      return actionsRender(actions);
    }

    return (
      <div className="user-profile-actions">
        {actions.map(action => (
          <button
            key={action.id}
            className={`user-profile-action ${action.variant || 'secondary'}`}
            disabled={action.disabled || action.loading}
            onClick={() => this.handleActionClick(action)}
          >
            {action.loading && '⏳ '}
            {action.icon}
            {action.label}
          </button>
        ))}
      </div>
    );
  };

  /**
   * Render sections
   */
  private renderSections = (sections: UserProfileSection[]): ReactNode => {
    const { sectionsRender } = this.props;
    const { collapsedSections } = this.state;

    if (sectionsRender) {
      return sectionsRender(sections);
    }

    return (
      <div className="user-profile-sections">
        {sections.map(section => (
          <div key={section.id} className="user-profile-section">
            <div
              className="user-profile-section-header"
              onClick={() => section.collapsible && this.handleSectionToggle(section)}
              role={section.collapsible ? 'button' : undefined}
              tabIndex={section.collapsible ? 0 : undefined}
            >
              <h3 className="user-profile-section-title">
                {section.icon}
                {section.title}
                {section.badge}
              </h3>
              
              {section.collapsible && (
                <div className="user-profile-section-toggle">
                  {collapsedSections.has(section.id) ? '▼' : '▲'}
                </div>
              )}
            </div>
            
            <div
              className={`user-profile-section-content ${
                collapsedSections.has(section.id) ? 'collapsed' : ''
              }`}
            >
              {section.content}
            </div>
          </div>
        ))}
      </div>
    );
  };

  /**
   * Render loading state
   */
  private renderLoading = (): ReactNode => {
    const { loadingMessage } = this.props;

    return (
      <div className="user-profile-loading">
        <div className="user-profile-spinner">⏳</div>
        {loadingMessage}
      </div>
    );
  };

  /**
   * Render error state
   */
  private renderError = (error: Error): ReactNode => {
    const { theme } = this.props;

    return (
      <div className={css`
        padding: ${theme.spacing.lg};
        background: ${theme.colors.semantic.error};
        color: ${theme.colors.text.inverse};
        border-radius: ${theme.radius.md};
        text-align: center;
      `}>
        <div className={css`
          font-size: ${theme.typography.fontSize.lg};
          font-weight: ${theme.typography.fontWeight.semibold};
          margin-bottom: ${theme.spacing.sm};
        `}>
          🚨 UserProfile Error
        </div>
        
        <p className={css`
          font-size: ${theme.typography.fontSize.base};
          margin: 0 0 ${theme.spacing.md} 0;
        `}>
          {error.message}
        </p>
        
        <button
          onClick={() => window.location.reload()}
          className={css`
            padding: ${theme.spacing.sm} ${theme.spacing.md};
            background: ${theme.colors.brand[500]};
            color: ${theme.colors.text.inverse};
            border: none;
            border-radius: ${theme.radius.sm};
            font-size: ${theme.typography.fontSize.sm};
            cursor: pointer;
            transition: all 0.2s ease;
            
            &:hover {
              background: ${theme.colors.brand[600]};
            }
          `}
        >
          🔄 Reload
        </button>
      </div>
    );
  };

  public override render(): ReactNode {
    const {
      theme,
      variant = 'default',
      size = 'md',
      layout = 'card',
      bordered = false,
      disabled = false,
      readonly = false,
      loading = false,
      showAvatar = true,
      showCoverImage = true,
      showBio = true,
      showStats = true,
      showSocialLinks = true,
      showActions = true,
      showSections = true,
      emptyMessage,
      errorMessage,
      actions = [],
      sections = [],
      className,
      testId,
      id,
      ariaLabel,
      ariaDescribedBy,
      ariaLive = 'polite'
    } = this.props;

    const { isMounted, user } = this.state;

    if (!isMounted) {
      return null;
    }

    if (loading) {
      return this.renderLoading();
    }

    if (!user) {
      return (
        <div className="user-profile-empty">
          <div className="user-profile-empty-icon">👤</div>
          <div className="user-profile-empty-text">{emptyMessage}</div>
        </div>
      );
    }

    const userProfileStyles = createUserProfileStyles(theme, {
      variant,
      size,
      layout,
      bordered,
      disabled,
      loading,
      hasUser: !!user,
      hasAvatar: showAvatar,
      hasCoverImage: showCoverImage,
      hasBio: showBio,
      hasStats: showStats,
      hasSocialLinks: showSocialLinks,
      hasActions: showActions,
      hasSections: showSections
    });
    const responsiveStyles = createResponsiveStyles(theme);
    const animations = createUserProfileAnimations();

    return (
      <div
        className={css`${userProfileStyles} ${responsiveStyles} ${animations}`}
        ref={this.userProfileRef}
        role="article"
        aria-label={ariaLabel || 'User Profile'}
        aria-live={ariaLive}
        data-testid={testId}
        id={id}
      >
        {showCoverImage && this.renderUserCoverImage(user)}
        
        <div className="user-profile-header">
          {showAvatar && this.renderUserAvatar(user)}
          
          <div className="user-profile-info">
            <h2 className="user-profile-name">
              {this.getUserDisplayName(user)}
              {user.username && (
                <span className="user-profile-username">@{user.username}</span>
              )}
            </h2>
            
            {user.jobTitle && (
              <p className="user-profile-title">{user.jobTitle}</p>
            )}
            
            {user.location && (
              <p className="user-profile-location">
                📍 {user.location}
              </p>
            )}
          </div>
        </div>
        
        {showBio && this.renderUserBio(user)}
        
        {showStats && this.renderUserStats(user)}
        
        {showSocialLinks && this.renderSocialLinks(user)}
        
        {showActions && actions.length > 0 && this.renderActions(actions)}
        
        {showSections && sections.length > 0 && this.renderSections(sections)}
      </div>
    );
  }
}

export default UserProfile;
