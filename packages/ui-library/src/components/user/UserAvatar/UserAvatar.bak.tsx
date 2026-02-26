
import { cx } from '@emotion/css';
import { PureComponent, ReactNode } from 'react';
import { IUserAvatarProps, IUserAvatarState } from './interfaces';
import {
  userAvatarContainerStyles,
  userAvatarImageStyles,
  userAvatarResponsiveStyles,
  userAvatarTextStyles
} from './styles';

/**
 * UserAvatar Component
 * 
 * Enterprise-grade avatar component with comprehensive theme integration,
 * size variants, colors, and responsive design.
 */
export class UserAvatar extends PureComponent<IUserAvatarProps, IUserAvatarState> {
  static defaultProps: Partial<IUserAvatarProps> = {
    size: 40,
    variant: 'default',
    responsive: false
  };

  constructor(props: IUserAvatarProps) {
    super(props);
    this.state = {
      mounted: false,
      imageLoading: false,
      imageError: false
    };
  }

  public componentDidMount(): void {
    this.setState({ mounted: true });
  }

  public componentWillUnmount(): void {
    this.setState({ mounted: false });
  }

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

  public render(): ReactNode {
    const {
      user,
      size = 40,
      onClick,
      className,
      variant = 'default',
      responsive = false,
      testId,
      theme,
      children
    } = this.props;

    const { imageError } = this.state;
    const hasImage = !!(user.avatar && !imageError);
    const sizeVariant = this.getSizeVariant(size);

    return (
      <div
        className={cx(
          userAvatarContainerStyles(theme, sizeVariant, 'black', 'round', hasImage),
          responsive && userAvatarResponsiveStyles(theme),
          className
        )}
        data-testid={testId}
        onClick={onClick}
      >
        {hasImage ? (
          <img
            src={user.avatar}
            alt={`${user.name} avatar`}
            className={userAvatarImageStyles(theme, sizeVariant)}
            onError={() => this.setState({ imageError: true })}
          />
        ) : (
          <span className={userAvatarTextStyles(theme, sizeVariant)}>
            {user.name?.charAt(0).toUpperCase() || 'U'}
          </span>
        )}
        {children}
      </div>
    );
  }
}

export default UserAvatar;
