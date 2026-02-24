/**
 * ProfileContainer Component - Enterprise Business Logic Container
 * 
 * Business logic container for profile functionality that orchestrates
 * the pure UI profile components with profile services.
 * Follows enterprise patterns with proper service injection and state management.
 * 
 * Key characteristics:
 * - Contains all profile business logic
 * - Manages service integration and state
 * - Injects data and handlers into pure UI components
 * - Handles profile flow and error management
 * 
 * @author QuietSpace Frontend Team
 * @version 1.0.0
 * @since 2026-02-24
 */

import { PureComponent, ReactNode } from 'react';
import { cx } from '@emotion/css';

import type {
  IProfileContainerProps,
  IProfileContainerState,
  IUserProfile
} from './interfaces/IProfileContainer';
import { createProfileContainerStyles } from './styles/ProfileContainer.styles';

import { Container } from '@/shared/ui/components';
import { Text } from '@/shared/ui/components';
import { LoadingSpinner } from '@/shared/ui/components';

/**
 * ProfileContainer class component with enterprise patterns
 * 
 * This component contains ALL business logic for profiles:
 * - Service integration and profile calls
 * - State management for profile flow
 * - Error handling and validation
 * - Mock profile for development
 */
class ProfileContainer extends PureComponent<IProfileContainerProps, IProfileContainerState> {

  /**
   * Default props for the component
   */
  static defaultProps: Partial<IProfileContainerProps> = {
    showHeader: true,
    showActions: true,
    showConnections: true,
    layout: 'default',
    className: '',
    testId: 'profile-container'
  };

  /**
   * Constructor with proper initialization
   * @param {IProfileContainerProps} props - Component props
   */
  constructor(props: IProfileContainerProps) {
    super(props);

    this.state = {
      userProfile: null,
      isLoading: false,
      isError: false,
      error: null,
      isFollowing: false,
      isBlocked: false,
      viewFollowers: false,
      viewFollowing: false
    };

    // Explicit method binding for enterprise patterns
    this.handleFollow = this.handleFollow.bind(this);
    this.handleUnfollow = this.handleUnfollow.bind(this);
    this.handleBlock = this.handleBlock.bind(this);
    this.handleUnblock = this.handleUnblock.bind(this);
    this.handleViewFollowers = this.handleViewFollowers.bind(this);
    this.handleViewFollowing = this.handleViewFollowing.bind(this);
    this.handleRefresh = this.handleRefresh.bind(this);
    this.handleRetry = this.handleRetry.bind(this);
  }

  /**
   * Component did mount lifecycle
   */
  public override componentDidMount(): void {
    // Validate props
    this.validateProps();

    // Load profile data
    this.loadProfileData();
  }

  /**
   * Component did update lifecycle
   */
  public override componentDidUpdate(prevProps: IProfileContainerProps): void {
    // Handle prop changes
    if (prevProps.userId !== this.props.userId) {
      this.loadProfileData();
    }
  }

  /**
   * Validates component props
   * @throws {Error} When required props are missing
   */
  private validateProps(): void {
    const { theme } = this.props;

    if (!theme) {
      throw new Error('ProfileContainer: theme prop is required for enterprise consistency');
    }
  }

  /**
   * Loads profile data from service or mock
   */
  private loadProfileData = async (): Promise<void> => {
    const { userId, profileService, onProfileLoad } = this.props;

    this.setState({ isLoading: true, isError: false, error: null });

    try {
      // Load profile data
      let profileData: IUserProfile;

      if (profileService) {
        profileData = await profileService.getProfile(userId);
      } else {
        // Mock profile for development
        profileData = await this.mockProfile();
      }

      // Update state
      this.setState({
        userProfile: profileData,
        isFollowing: profileData.isFollowing || false,
        isBlocked: profileData.isBlocked || false,
        isLoading: false
      });

      // Callbacks
      if (onProfileLoad) {
        onProfileLoad(profileData);
      }

    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to load profile';
      this.setState({
        isLoading: false,
        isError: true,
        error: errorMessage
      });
    }
  };

  /**
   * Handles follow action
   */
  private handleFollow = async (): Promise<void> => {
    const { profileService, onFollow } = this.props;

    try {
      if (profileService) {
        await profileService.follow(this.props.userId);
      } else {
        // Mock follow for development
        this.mockFollow();
      }

      this.setState({ isFollowing: true });

      // Notify parent
      if (onFollow) {
        onFollow(this.props.userId);
      }

    } catch (error) {
      console.error('Failed to follow user:', error);
    }
  };

  /**
   * Handles unfollow action
   */
  private handleUnfollow = async (): Promise<void> => {
    const { profileService, onUnfollow } = this.props;

    try {
      if (profileService) {
        await profileService.unfollow(this.props.userId);
      } else {
        // Mock unfollow for development
        this.mockUnfollow();
      }

      this.setState({ isFollowing: false });

      // Notify parent
      if (onUnfollow) {
        onUnfollow(this.props.userId);
      }

    } catch (error) {
      console.error('Failed to unfollow user:', error);
    }
  };

  /**
   * Handles block action
   */
  private handleBlock = async (): Promise<void> => {
    const { profileService, onBlock } = this.props;

    try {
      if (profileService) {
        await profileService.block(this.props.userId);
      } else {
        // Mock block for development
        this.mockBlock();
      }

      this.setState({ isBlocked: true });

      // Notify parent
      if (onBlock) {
        onBlock(this.props.userId);
      }

    } catch (error) {
      console.error('Failed to block user:', error);
    }
  };

  /**
   * Handles unblock action
   */
  private handleUnblock = async (): Promise<void> => {
    const { profileService, onUnblock } = this.props;

    try {
      if (profileService) {
        await profileService.unblock(this.props.userId);
      } else {
        // Mock unblock for development
        this.mockUnblock();
      }

      this.setState({ isBlocked: false });

      // Notify parent
      if (onUnblock) {
        onUnblock(this.props.userId);
      }

    } catch (error) {
      console.error('Failed to unblock user:', error);
    }
  };

  /**
   * Handles view followers
   */
  private handleViewFollowers = (): void => {
    this.setState({ viewFollowers: true, viewFollowing: false });

    // Notify parent
    if (this.props.onViewFollowers) {
      this.props.onViewFollowers();
    }
  };

  /**
   * Handles view following
   */
  private handleViewFollowing = (): void => {
    this.setState({ viewFollowers: false, viewFollowing: true });

    // Notify parent
    if (this.props.onViewFollowing) {
      this.props.onViewFollowing();
    }
  };

  /**
   * Handles refresh
   */
  private handleRefresh = (): void => {
    this.loadProfileData();

    // Notify parent
    if (this.props.onRefresh) {
      this.props.onRefresh();
    }
  };

  /**
   * Handles retry for errors
   */
  private handleRetry = (): void => {
    this.loadProfileData();
  };

  /**
   * Mock profile for development
   * @returns {Promise<IUserProfile>} Mock profile data
   */
  private mockProfile = async (): Promise<IUserProfile> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    return {
      id: this.props.userId || 'user-1',
      name: 'John Doe',
      username: 'johndoe',
      bio: 'Software developer passionate about building amazing applications. Love to explore new technologies and share knowledge with the community.',
      avatar: 'https://i.pravatar.cc/150?u=johndoe',
      location: 'San Francisco, CA',
      website: 'https://johndoe.dev',
      joinDate: 'January 2023',
      isVerified: true,
      isFollowing: false,
      isBlocked: false,
      followerCount: 1234,
      followingCount: 567,
      postCount: 89,
      stats: {
        posts: 89,
        likes: 2345,
        comments: 456,
        shares: 123
      },
      socialLinks: {
        twitter: 'johndoe',
        github: 'johndoe',
        linkedin: 'johndoe'
      }
    };
  };

  /**
   * Mock follow for development
   */
  private mockFollow = (): void => {
    console.log(`Mock follow user ${this.props.userId}`);
  };

  /**
   * Mock unfollow for development
   */
  private mockUnfollow = (): void => {
    console.log(`Mock unfollow user ${this.props.userId}`);
  };

  /**
   * Mock block for development
   */
  private mockBlock = (): void => {
    console.log(`Mock block user ${this.props.userId}`);
  };

  /**
   * Mock unblock for development
   */
  private mockUnblock = (): void => {
    console.log(`Mock unblock user ${this.props.userId}`);
  };

  /**
   * Renders loading state
   * @returns {ReactNode} Loading component
   */
  private renderLoading(): ReactNode {
    const { theme } = this.props;

    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '400px',
        background: theme.colors.background.primary
      }}>
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  /**
   * Renders error state
   * @returns {ReactNode} Error component
   */
  private renderError(): ReactNode {
    const { theme } = this.props;

    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '400px',
        padding: theme.spacing.xl,
        flexDirection: 'column',
        gap: theme.spacing.md
      }}>
        <Text variant="h3" color="error">
          Error Loading Profile
        </Text>
        <Text variant="body2" color="secondary">
          Failed to load profile. Please try again later.
        </Text>
        <button
          onClick={this.handleRetry}
          style={{
            padding: theme.spacing.sm,
            background: theme.colors.brand['500'],
            color: theme.colors.text.inverse,
            border: 'none',
            borderRadius: theme.radius.md,
            cursor: 'pointer'
          }}
        >
          Retry
        </button>
      </div>
    );
  }

  /**
   * Renders header section
   * @returns {ReactNode} Header component
   */
  private renderHeader(): ReactNode {
    const { theme, showHeader, title } = this.props;

    if (!showHeader) return null;

    return (
      <Container variant="default" style={{
        padding: theme.spacing.lg,
        borderBottom: `1px solid ${theme.colors.border.light}`,
        textAlign: 'center'
      }}>
        <Text variant="h2" size="xl">
          {title || 'Profile'}
        </Text>
      </Container>
    );
  }

  /**
   * Renders profile header
   * @returns {ReactNode} Profile header component
   */
  private renderProfileHeader(): ReactNode {
    const { theme } = this.props;
    const { userProfile, isFollowing, isBlocked } = this.state;

    if (!userProfile) return null;

    return (
      <Container variant="default" style={{
        padding: theme.spacing.xl,
        display: 'flex',
        alignItems: 'center',
        gap: theme.spacing.lg
      }}>
        <div style={{
          width: '120px',
          height: '120px',
          borderRadius: '50%',
          background: `url(${userProfile.avatar}) center/cover`,
          flexShrink: 0
        }} />
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: theme.spacing.sm, marginBottom: theme.spacing.sm }}>
            <Text variant="h3" size="lg" weight="medium">
              {userProfile.name}
            </Text>
            {userProfile.isVerified && (
              <div style={{
                width: '20px',
                height: '20px',
                borderRadius: '50%',
                background: theme.colors.semantic.success,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: theme.colors.text.inverse,
                fontSize: '12px'
              }}>
                ✓
              </div>
            )}
          </div>
          <Text variant="body2" color="secondary" style={{ marginBottom: theme.spacing.sm }}>
            @{userProfile.username}
          </Text>
          {userProfile.bio && (
            <Text variant="body2" style={{ marginBottom: theme.spacing.md }}>
              {userProfile.bio}
            </Text>
          )}
          <div style={{ display: 'flex', gap: theme.spacing.md, marginBottom: theme.spacing.md }}>
            <Text variant="body2" color="secondary">
              📍 {userProfile.location}
            </Text>
            <Text variant="body2" color="secondary">
              📅 Joined {userProfile.joinDate}
            </Text>
          </div>
          <div style={{ display: 'flex', gap: theme.spacing.sm }}>
            {!isBlocked && (
              <>
                {isFollowing ? (
                  <button
                    onClick={this.handleUnfollow}
                    style={{
                      padding: theme.spacing.sm,
                      background: 'transparent',
                      color: theme.colors.text.primary,
                      border: `1px solid ${theme.colors.border.medium}`,
                      borderRadius: theme.radius.md,
                      cursor: 'pointer'
                    }}
                  >
                    Following
                  </button>
                ) : (
                  <button
                    onClick={this.handleFollow}
                    style={{
                      padding: theme.spacing.sm,
                      background: theme.colors.brand['500'],
                      color: theme.colors.text.inverse,
                      border: 'none',
                      borderRadius: theme.radius.md,
                      cursor: 'pointer'
                    }}
                  >
                    Follow
                  </button>
                )}
              </>
            )}
            <button
              onClick={isBlocked ? this.handleUnblock : this.handleBlock}
              style={{
                padding: theme.spacing.sm,
                background: isBlocked ? theme.colors.semantic.success : theme.colors.semantic.error,
                color: theme.colors.text.inverse,
                border: 'none',
                borderRadius: theme.radius.md,
                cursor: 'pointer'
              }}
            >
              {isBlocked ? 'Unblock' : 'Block'}
            </button>
          </div>
        </div>
      </Container>
    );
  }

  /**
   * Renders profile stats
   * @returns {ReactNode} Profile stats component
   */
  private renderProfileStats(): ReactNode {
    const { theme } = this.props;
    const { userProfile } = this.state;

    if (!userProfile) return null;

    return (
      <Container variant="default" style={{
        padding: theme.spacing.lg,
        borderBottom: `1px solid ${theme.colors.border.light}`,
        display: 'flex',
        justifyContent: 'space-around'
      }}>
        <div style={{ textAlign: 'center' }}>
          <Text variant="h4" size="lg" weight="medium">
            {userProfile.postCount}
          </Text>
          <Text variant="body2" color="secondary">
            Posts
          </Text>
        </div>
        <div style={{ textAlign: 'center', cursor: 'pointer' }} onClick={this.handleViewFollowers}>
          <Text variant="h4" size="lg" weight="medium">
            {userProfile.followerCount}
          </Text>
          <Text variant="body2" color="secondary">
            Followers
          </Text>
        </div>
        <div style={{ textAlign: 'center', cursor: 'pointer' }} onClick={this.handleViewFollowing}>
          <Text variant="h4" size="lg" weight="medium">
            {userProfile.followingCount}
          </Text>
          <Text variant="body2" color="secondary">
            Following
          </Text>
        </div>
      </Container>
    );
  }

  /**
   * Renders component content
   * @returns {ReactNode} Rendered component
   */
  public override render(): ReactNode {
    const { theme, className, testId, children } = this.props;
    const { isLoading, isError } = this.state;

    const containerStyles = createProfileContainerStyles({ theme });

    if (isLoading) {
      return this.renderLoading();
    }

    if (isError) {
      return this.renderError();
    }

    return (
      <div className={cx(containerStyles, className)} data-testid={testId}>
        {this.renderHeader()}
        {this.renderProfileHeader()}
        {this.renderProfileStats()}
        {children}
      </div>
    );
  }
}

export default ProfileContainer;
