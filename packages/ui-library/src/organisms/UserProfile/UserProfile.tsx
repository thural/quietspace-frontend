/** @jsx jsx */
import { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';
import type { IUserProfileProps, IUserProfileState } from './interfaces/IUserProfile';
import {
  createUserProfileStyles,
  createProfileHeaderStyles,
  createProfileContentStyles,
  createProfileStatsStyles,
  createProfileActionsStyles,
  createResponsiveStyles
} from './styles/UserProfile.styles';
// Import atoms for atomic composition
import Button from '../../atoms/Button';
import Text from '../../atoms/Text';
import Container from '../../atoms/Container';
// Import molecules for molecular composition
import { FormField } from '../../molecules/form/FormField';

/**
 * UserProfile Organism Component
 * 
 * Enterprise-grade user profile component with molecular composition
 * following class-based architecture patterns.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */
class UserProfile extends PureComponent<IUserProfileProps, IUserProfileState> {
  constructor(props: IUserProfileProps) {
    super(props);
    this.state = {
      isFollowing: props.defaultFollowing || false,
      isEditing: false,
      activeTab: props.defaultTab || 'posts',
      editForm: {
        name: props.user?.name || '',
        username: props.user?.username || '',
        bio: props.user?.bio || ''
      }
    };
  }

  /**
   * Handle follow/unfollow action
   */
  private handleFollowToggle = (): void => {
    this.setState(prevState => ({
      isFollowing: !prevState.isFollowing
    }));

    if (this.props.onFollowToggle) {
      this.props.onFollowToggle(!this.state.isFollowing);
    }
  };

  /**
   * Handle edit profile toggle
   */
  private handleEditToggle = (): void => {
    const { user } = this.props;

    this.setState(prevState => {
      const newEditingState = !prevState.isEditing;

      // Reset form when entering edit mode
      if (newEditingState) {
        return {
          ...prevState,
          isEditing: newEditingState,
          editForm: {
            name: user?.name || '',
            username: user?.username || '',
            bio: user?.bio || ''
          }
        };
      }

      return { ...prevState, isEditing: newEditingState };
    });

    if (this.props.onEditToggle) {
      this.props.onEditToggle(!this.state.isEditing);
    }
  };

  /**
   * Handle edit form field change
   */
  private handleEditFieldChange = (fieldName: string, value: string): void => {
    this.setState(prevState => ({
      editForm: {
        ...prevState.editForm,
        [fieldName]: value
      }
    }));
  };

  /**
   * Handle edit form submission
   */
  private handleEditSubmit = (): void => {
    const { editForm } = this.state;
    const { onProfileUpdate } = this.props;

    // Call the update handler if provided
    if (onProfileUpdate) {
      onProfileUpdate(editForm);
    }

    // Exit edit mode
    this.setState({ isEditing: false });
  };

  /**
   * Handle tab change
   */
  private handleTabChange = (tab: string): void => {
    this.setState({ activeTab: tab });

    if (this.props.onTabChange) {
      this.props.onTabChange(tab);
    }
  };

  /**
   * Get user profile CSS classes
   */
  private getUserProfileClasses = (): string => {
    const { theme, variant = 'default', size = 'md', className } = this.props;

    const baseStyles = createUserProfileStyles(theme, variant, size);
    const responsiveStyles = createResponsiveStyles(theme);

    return css`
      ${baseStyles}
      ${responsiveStyles}
      ${className || ''}
    `;
  };

  /**
   * Render edit form
   */
  private renderEditForm = (): ReactNode => {
    const { theme } = this.props;
    const { editForm } = this.state;

    return (
      <Container variant="default" style={{
        padding: theme?.spacing.lg,
        backgroundColor: theme?.colors.neutral[50],
        borderRadius: theme?.radius.md,
        border: `1px solid ${theme?.colors.neutral[200]}`,
        marginBottom: theme?.spacing.lg
      }}>
        <Text variant="h4" style={{
          marginBottom: theme?.spacing.lg,
          color: theme?.colors.text.primary
        }}>
          Edit Profile
        </Text>

        <FormField
          label="Name"
          name="name"
          value={editForm.name}
          placeholder="Enter your name"
          type="text"
          required
          onChange={(value: string) => this.handleEditFieldChange('name', value)}
          theme={theme}
        />

        <FormField
          label="Username"
          name="username"
          value={editForm.username}
          placeholder="Enter your username"
          type="text"
          required
          onChange={(value: string) => this.handleEditFieldChange('username', value)}
          theme={theme}
        />

        <FormField
          label="Bio"
          name="bio"
          value={editForm.bio}
          placeholder="Tell us about yourself"
          type="text"
          onChange={(value: string) => this.handleEditFieldChange('bio', value)}
          theme={theme}
        />

        <Container variant="default" style={{
          display: 'flex',
          gap: theme?.spacing.md,
          marginTop: theme?.spacing.lg
        }}>
          <Button
            variant="primary"
            onClick={this.handleEditSubmit}
            theme={theme}
          >
            Save Changes
          </Button>
          <Button
            variant="secondary"
            onClick={this.handleEditToggle}
            theme={theme}
          >
            Cancel
          </Button>
        </Container>
      </Container>
    );
  };

  /**
   * Render profile header
   */
  private renderProfileHeader = (): ReactNode => {
    const { theme, user, showEditButton = true } = this.props;
    const { isEditing } = this.state;

    const headerStyles = createProfileHeaderStyles(theme);

    return (
      <div className={css`
        ${headerStyles}
        display: flex;
        align-items: center;
        gap: ${theme.spacing.lg};
        margin-bottom: ${theme.spacing.xl};
      `}>
        {user.avatar && (
          <div className={css`
            position: relative;
            flex-shrink: 0;
          `}>
            <img
              src={user.avatar}
              alt={user.name}
              className={css`
                width: 120px;
                height: 120px;
                border-radius: ${theme.radius.full};
                object-fit: cover;
                border: 3px solid ${theme.colors.neutral[200]};
              `}
            />

            {user.isOnline && (
              <div className={css`
                position: absolute;
                bottom: 8px;
                right: 8px;
                width: 16px;
                height: 16px;
                background-color: ${theme.colors.semantic.success};
                border: 2px solid ${theme.colors.background.transparent};
                border-radius: ${theme.radius.full};
              `} />
            )}
          </div>
        )}

        <div className={css`
          flex: 1;
        `}>
          <h2 className={css`
            font-size: ${theme.typography.fontSize['2xl']};
            font-weight: ${theme.typography.fontWeight.bold};
            color: ${theme.colors.text.primary};
            margin: 0 0 ${theme.spacing.sm} 0;
          `}>
            {user.name}
          </h2>

          {user.username && (
            <p className={css`
              font-size: ${theme.typography.fontSize.lg};
              color: ${theme.colors.text.secondary};
              margin: 0 0 ${theme.spacing.md} 0;
            `}>
              @{user.username}
            </p>
          )}

          {user.bio && (
            <p className={css`
              font-size: ${theme.typography.fontSize.base};
              color: ${theme.colors.text.secondary};
              line-height: 1.6;
              margin: 0 0 ${theme.spacing.lg} 0;
            `}>
              {user.bio}
            </p>
          )}
        </div>

        {showEditButton && (
          <button
            className={css`
              background-color: ${isEditing ? theme.colors.semantic.warning : theme.colors.brand[500]};
              color: ${theme.colors.background.transparent};
              border: none;
              padding: ${theme.spacing.sm} ${theme.spacing.lg};
              border-radius: ${theme.radius.md};
              font-weight: ${theme.typography.fontWeight.medium};
              cursor: pointer;
              transition: all ${theme.animation.duration.fast} ${theme.animation.easing.easeOut};
              
              &:hover {
                background-color: ${isEditing ? theme.colors.semantic.warning : theme.colors.brand[600]};
              }
            `}
            onClick={this.handleEditToggle}
          >
            {isEditing ? 'Cancel' : 'Edit Profile'}
          </button>
        )}
      </div>
    );
  };

  /**
   * Render profile stats
   */
  private renderProfileStats = (): ReactNode => {
    const { theme, user, showStats = true } = this.props;

    if (!showStats || !user.stats) return null;

    const statsStyles = createProfileStatsStyles(theme);

    return (
      <div className={css`
        ${statsStyles}
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
        gap: ${theme.spacing.lg};
        margin-bottom: ${theme.spacing.xl};
      `}>
        {user.stats.followers && (
          <div className={css`
            text-align: center;
          `}>
            <div className={css`
              font-size: ${theme.typography.fontSize['2xl']};
              font-weight: ${theme.typography.fontWeight.bold};
              color: ${theme.colors.text.primary};
            `}>
              {user.stats.followers}
            </div>
            <div className={css`
              font-size: ${theme.typography.fontSize.sm};
              color: ${theme.colors.text.secondary};
              margin-top: ${theme.spacing.xs};
            `}>
              Followers
            </div>
          </div>
        )}

        {user.stats.following && (
          <div className={css`
            text-align: center;
          `}>
            <div className={css`
              font-size: ${theme.typography.fontSize['2xl']};
              font-weight: ${theme.typography.fontWeight.bold};
              color: ${theme.colors.text.primary};
            `}>
              {user.stats.following}
            </div>
            <div className={css`
              font-size: ${theme.typography.fontSize.sm};
              color: ${theme.colors.text.secondary};
              margin-top: ${theme.spacing.xs};
            `}>
              Following
            </div>
          </div>
        )}

        {user.stats.posts && (
          <div className={css`
            text-align: center;
          `}>
            <div className={css`
              font-size: ${theme.typography.fontSize['2xl']};
              font-weight: ${theme.typography.fontWeight.bold};
              color: ${theme.colors.text.primary};
            `}>
              {user.stats.posts}
            </div>
            <div className={css`
              font-size: ${theme.typography.fontSize.sm};
              color: ${theme.colors.text.secondary};
              margin-top: ${theme.spacing.xs};
            `}>
              Posts
            </div>
          </div>
        )}

        {user.stats.likes && (
          <div className={css`
            text-align: center;
          `}>
            <div className={css`
              font-size: ${theme.typography.fontSize['2xl']};
              font-weight: ${theme.typography.fontWeight.bold};
              color: ${theme.colors.text.primary};
            `}>
              {user.stats.likes}
            </div>
            <div className={css`
              font-size: ${theme.typography.fontSize.sm};
              color: ${theme.colors.text.secondary};
              margin-top: ${theme.spacing.xs};
            `}>
              Likes
            </div>
          </div>
        )}
      </div>
    );
  };

  /**
   * Render profile actions
   */
  private renderProfileActions = (): ReactNode => {
    const { theme, user, showFollowButton = true, showMessageButton = true } = this.props;
    const { isFollowing } = this.state;

    if (!showFollowButton && !showMessageButton) return null;

    const actionsStyles = createProfileActionsStyles(theme);

    return (
      <div className={css`
        ${actionsStyles}
        display: flex;
        gap: ${theme.spacing.md};
        margin-bottom: ${theme.spacing.xl};
      `}>
        {showFollowButton && user.id !== 'current' && (
          <button
            className={css`
              background-color: ${isFollowing ? theme.colors.neutral[200] : theme.colors.brand[500]};
              color: ${isFollowing ? theme.colors.text.primary : theme.colors.background.transparent};
              border: 1px solid ${isFollowing ? theme.colors.neutral[300] : theme.colors.brand[500]};
              padding: ${theme.spacing.sm} ${theme.spacing.lg};
              border-radius: ${theme.radius.md};
              font-weight: ${theme.typography.fontWeight.medium};
              cursor: pointer;
              transition: all ${theme.animation.duration.fast} ${theme.animation.easing.easeOut};
              flex: 1;
              
              &:hover {
                background-color: ${isFollowing ? theme.colors.neutral[300] : theme.colors.brand[600]};
                border-color: ${isFollowing ? theme.colors.neutral[400] : theme.colors.brand[600]};
              }
            `}
            onClick={this.handleFollowToggle}
          >
            {isFollowing ? 'Following' : 'Follow'}
          </button>
        )}

        {showMessageButton && user.id !== 'current' && (
          <button
            className={css`
              background-color: ${theme.colors.neutral[100]};
              color: ${theme.colors.text.primary};
              border: 1px solid ${theme.colors.neutral[200]};
              padding: ${theme.spacing.sm} ${theme.spacing.lg};
              border-radius: ${theme.radius.md};
              font-weight: ${theme.typography.fontWeight.medium};
              cursor: pointer;
              transition: all ${theme.animation.duration.fast} ${theme.animation.easing.easeOut};
              flex: 1;
              
              &:hover {
                background-color: ${theme.colors.neutral[200]};
                border-color: ${theme.colors.neutral[300]};
              }
            `}
            onClick={() => this.props.onMessage?.(user.id)}
          >
            Message
          </button>
        )}
      </div>
    );
  };

  /**
   * Render profile tabs
   */
  private renderProfileTabs = (): ReactNode => {
    const { theme, tabs = ['posts', 'about', 'media'] } = this.props;
    const { activeTab } = this.state;

    const tabStyles = css`
      display: flex;
      border-bottom: 1px solid ${theme.colors.neutral[200]};
      margin-bottom: ${theme.spacing.lg};
    `;

    const tabButtonStyles = css`
      padding: ${theme.spacing.md} ${theme.spacing.lg};
      background: none;
      border: none;
      border-bottom: 2px solid transparent;
      color: ${theme.colors.text.secondary};
      font-weight: ${theme.typography.fontWeight.medium};
      cursor: pointer;
      transition: all ${theme.animation.duration.fast} ${theme.animation.easing.easeOut};
      
      &:hover {
        color: ${theme.colors.text.primary};
      }
      
      &.active {
        color: ${theme.colors.brand[500]};
        border-bottom-color: ${theme.colors.brand[500]};
      }
    `;

    return (
      <Container variant="default" className={tabStyles}>
        {tabs.map((tab: string) => (
          <Button
            key={tab}
            variant="ghost"
            size="sm"
            theme={theme}
            className={css`
              ${tabButtonStyles}
              ${activeTab === tab && css`
                color: ${theme.colors.brand[500]};
                border-bottom-color: ${theme.colors.brand[500]};
              `}
            `}
            onClick={() => this.handleTabChange(tab)}
          >
            <Text variant="body2">{tab.charAt(0).toUpperCase() + tab.slice(1)}</Text>
          </Button>
        ))}
      </Container>
    );
  };

  /**
   * Render tab content
   */
  private renderTabContent = (): ReactNode => {
    const { theme, user } = this.props;
    const { activeTab } = this.state;

    const contentStyles = createProfileContentStyles(theme);

    switch (activeTab) {
      case 'posts':
        return (
          <div className={contentStyles}>
            {user.posts && user.posts.length > 0 ? (
              <div className={css`
                display: grid;
                gap: ${theme.spacing.lg};
              `}>
                {user.posts.map((post: any, index: number) => (
                  <div
                    key={post.id || index}
                    className={css`
                      background-color: ${theme.colors.background.primary};
                      border: 1px solid ${theme.colors.neutral[200]};
                      border-radius: ${theme.radius.md};
                      padding: ${theme.spacing.lg};
                    `}
                  >
                    {post.content}
                  </div>
                ))}
              </div>
            ) : (
              <div className={css`
                text-align: center;
                color: ${theme.colors.text.secondary};
                padding: ${theme.spacing['2xl']};
              `}>
                No posts yet
              </div>
            )}
          </div>
        );

      case 'about':
        return (
          <div className={contentStyles}>
            {user.about && (
              <div className={css`line-height: 1.8;`}>
                <div className={css`display:grid; gap: ${theme.spacing.lg};`}>
                </div>

                {user.posts?.map((post: any, index: number) => (
                  <div
                    key={post.id || index}
                    className={css`
                    background-color: ${theme.colors.background.primary};
                    border: 1px solid ${theme.colors.neutral[200]};
                    border-radius: ${theme.radius.md};
                    padding: ${theme.spacing.lg};
                  `}
                  >
                    {post.content}
                  </div>
                ))}
              </div>
            ) : (
            <div className={css`
              text-align: center;
              color: ${theme.colors.text.secondary};
              padding: ${theme.spacing['2xl']};
            `}>
              No posts yet
            </div>
            )}
          </div >
        );

      case 'about':
        return (
          <div className={contentStyles}>
            {user.about && (
              <div className={css`
              line-height: 1.8;
              color: ${theme.colors.text.primary};
            `}>
                {user.about}
              </div>
            ) : (
            <div className={css`
              text-align: center;
              color: ${theme.colors.text.secondary};
              padding: ${theme.spacing['2xl']};
            `}>
              No about information
            </div>
          )}
          </div>
        );

      case 'media':
        return (
          <div className={contentStyles}>
            {user.media && user.media.length > 0 ? (
              <div className={css`
              display: grid;
              grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
              gap: ${theme.spacing.lg};
            `}>
                {user.media.map((media: any, index: number) => (
                  <div
                    key={media.id || index}
                    className={css`
                    background-color: ${theme.colors.background.primary};
                    border: 1px solid ${theme.colors.neutral[200]};
                    border-radius: ${theme.radius.md};
                    overflow: hidden;
                  `}
                  >
                    {media.type === 'image' && (
                      <img
                        src={media.url}
                        alt={media.caption}
                        className={css`
                        width: 100%;
                        height: 200px;
                        object-fit: cover;
                      `}
                      />
                    )}
                    {media.type === 'video' && (
                      <video
                        src={media.url}
                        className={css`
                        width: 100%;
                        height: 200px;
                        object-fit: cover;
                      `}
                        controls
                      />
                    )}
                    {media.caption && (
                      <div className={css`
                      padding: ${theme.spacing.md};
                      font-size: ${theme.typography.fontSize.sm};
                      color: ${theme.colors.text.secondary};
                    `}>
                        {media.caption}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className={css`
              text-align: center;
              color: ${theme.colors.text.secondary};
              padding: ${theme.spacing['2xl']};
            `}>
                No media yet
              </div>
            )}
          </div>
        );
        <div className={contentStyles}>
          {user.media && user.media.length > 0 ? (
            <div className={css`
                display: grid;
                grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
                gap: ${theme.spacing.lg};
              `}>
              {user.media.map((media: any, index: number) => (
                <div
                  key={media.id || index}
                  className={css`
                      background-color: ${theme.colors.background.primary};
                      border: 1px solid ${theme.colors.neutral[200]};
                      border-radius: ${theme.radius.md};
                      overflow: hidden;
                    `}
                >
                  {media.type === 'image' && (
                    <img
                      src={media.url}
                      alt={media.caption}
                      className={css`
                          width: 100%;
                          height: 200px;
                          object-fit: cover;
                        `}
                    />
                  )}
                  {media.type === 'video' && (
                    <video
                      src={media.url}
                      className={css`
                          width: 100%;
                          height: 200px;
                          object-fit: cover;
                        `}
                      controls
                    />
                  )}
                  {media.caption && (
                    <div className={css`
                        padding: ${theme.spacing.md};
                        font-size: ${theme.typography.fontSize.sm};
                        color: ${theme.colors.text.secondary};
                      `}>
                      {media.caption}
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className={css`
                text-align: center;
                color: ${theme.colors.text.secondary};
                padding: ${theme.spacing['2xl']};
              `}>
              No media yet
            </div>
          )}
        </div>
        );

      default:
        return null;
    }
  };

  render(): ReactNode {
    const { theme, style, testId } = this.props;
    const { isEditing } = this.state;

    return (
      <div
        style={style}
        test-id={testId}
        className={this.getUserProfileClasses()}
        role="article"
        aria-label="User profile"
      >
        {this.renderProfileHeader()}
        {isEditing && this.renderEditForm()}
        {this.renderProfileStats()}
        {this.renderProfileActions()}
        {this.renderProfileTabs()}
        {this.renderTabContent()}
      </div>
    );
  }
}

export default UserProfile;
