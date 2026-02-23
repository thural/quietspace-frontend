import {BaseClassComponent} from '../../base/BaseClassComponent';
import {css, cx} from '@emotion/css';
import {ReactNode} from 'react';
import type {ThemeTokens} from '@quiet-space/core-theming/src/tokens';
import {IUserCardData, IUserCardProps, IUserCardState} from './interfaces';
import {
  userCardAvatarContainerStyles,
  userCardChildrenStyles,
  userCardContainerStyles,
  userCardDetailsContainerStyles,
  userCardDetailsStyles,
  userCardEmailStyles,
  userCardHeaderStyles,
  userCardLoadingOverlayStyles,
  userCardLoadingSpinnerStyles,
  userCardNameStyles,
  userCardResponsiveStyles,
  userCardRoleStyles
} from './styles';

/**
 * UserCard Component
 *
 * Enterprise-grade user card component with comprehensive theme integration,
 * data fetching, loading states, and responsive design.
 */
export class UserCard extends BaseClassComponent<IUserCardProps, IUserCardState> {
  static defaultProps: Partial<IUserCardProps> = {
    isDisplayEmail: true,
    isDisplayName: true,
    isIgnoreNavigation: false,
  };

  protected getInitialState(): Partial<IUserCardState> {
    return {
      isLoading: true,
      user: undefined,
      signedUser: this.getMockSignedUser()
    };
  }

  /**
   * Get mock signed in user data
   */
  private getMockSignedUser = (): IUserCardData => {
    return {
      id: 'signed-user',
      username: 'Signed User',
      email: 'signed@example.com',
      avatar: undefined,
      role: 'Authenticated'
    };
  };

  /**
   * Mock data fetching for user
   */
  private fetchUserData = (): void => {
    const { userId } = this.props;

    // Simulate API call
    setTimeout(() => {
      const mockUser = userId ? {
        id: userId,
        username: 'Mock User',
        email: 'mock@example.com',
        avatar: undefined,
        role: 'User'
      } : undefined;

      this.safeSetState({
        isLoading: false,
        user: mockUser,
        signedUser: this.getMockSignedUser()
      });
    }, 100);
  };

  /**
   * Handle user navigation
   */
  private handleUserNavigation = (e: React.MouseEvent): void => {
    e.stopPropagation();

    const { isIgnoreNavigation, userId } = this.props;
    const { signedUser } = this.state;

    if (isIgnoreNavigation) return;

    if (userId === signedUser?.id) {
      // Navigate to signed user's profile
      window.location.href = '/profile';
    } else if (userId) {
      // Navigate to specific user's profile
      window.location.href = `/profile/${userId}`;
    }
  };

  override componentDidMount(): void {
    this.fetchUserData();
  }

  override componentDidUpdate(prevProps: IUserCardProps): void {
    const { userId } = this.props;
    const { userId: prevUserId } = prevProps;

    if (userId !== prevUserId) {
      this.fetchUserData();
    }
  }

  /**
   * Render avatar with proper styling
   */
  private renderAvatar = (user: IUserCardData, theme: ThemeTokens): ReactNode => {
    return (
      <div className={userCardAvatarContainerStyles(theme)}>
        <div className={css`
          width: 48px;
          height: 48px;
          border-radius: ${theme.radius.full};
          overflow: hidden;
          background: ${user.avatar ? 'transparent' : theme.colors.brand?.['500'] || '#007bff'};
          color: ${user.avatar ? 'transparent' : theme.colors.text.inverse};
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 16px;
          font-weight: ${theme.typography.fontWeights.medium};
          text-transform: uppercase;
          letter-spacing: 0.05em;
          user-select: none;
        `}>
          {user.avatar ? (
            <img
              src={user.avatar}
              alt={`${user.username} avatar`}
              className={css`
                width: 100%;
                height: 100%;
                object-fit: cover;
                border-radius: inherit;
              `}
            />
          ) : (
            <span>{user.username.charAt(0).toUpperCase()}</span>
          )}
        </div>
      </div>
    );
  };

  // Duplicate render method removed - using renderContent instead

  /**
   * Render the main content of the UserCard component
   */
  protected override renderContent(): ReactNode {
    const {
      user,
      isDisplayEmail = true,
      isDisplayName = true,
      isIgnoreNavigation = false,
      children,
      className,
      testId,
      id,
      onClick,
      theme
    } = this.props;
    const { isLoading } = this.state;

    const containerStyles = cx(
      userCardContainerStyles(theme, isLoading || !user),
      userCardResponsiveStyles(theme),
      className
    );

    // Show loading overlay while fetching data
    if (isLoading || !user) {
      return (
        <div
          className={containerStyles}
          data-testid={testId}
          id={id?.toString()}
          onClick={onClick}
        >
          <div className={userCardLoadingOverlayStyles(theme)}>
            <div className={userCardLoadingSpinnerStyles(theme)} />
          </div>
        </div>
      );
    }

    return (
      <div
        className={containerStyles}
        data-testid={testId}
        id={id?.toString()}
        onClick={this.handleUserNavigation}
      >
        <div className={userCardHeaderStyles(theme)}>
          {this.renderAvatar(user, theme)}

          <div className={userCardDetailsContainerStyles(theme)}>
            <div className={userCardDetailsStyles(theme)}>
              {isDisplayName && (
                <div className={userCardNameStyles(theme)}>
                  {user.username}
                </div>
              )}

              {isDisplayEmail && user.email && (
                <div className={userCardEmailStyles(theme)}>
                  {user.email}
                </div>
              )}

              {user.role && (
                <div className={userCardRoleStyles(theme)}>
                  {user.role}
                </div>
              )}
            </div>
          </div>
        </div>

        {children && (
          <div className={userCardChildrenStyles(theme)}>
            {children}
          </div>
        )}
      </div>
    );
  }
}

export default UserCard;
