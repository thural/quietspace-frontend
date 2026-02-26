/**
 * UserAvatar Container Component
 * 
 * Enterprise container component that manages user avatar state and business logic.
 * Handles image loading, error handling, and user interactions while keeping the
 * UserAvatar component pure and focused on rendering.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import React, { PureComponent, ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import UserAvatar, { IUserAvatarProps, User } from './UserAvatar';

/**
 * UserAvatar Container Props Interface
 */
export interface IUserAvatarContainerProps extends Omit<IUserAvatarProps, 'mounted' | 'imageLoading' | 'imageError' | 'onImageLoad' | 'onImageError'> {
  /** Theme object for token access (required for enterprise consistency) */
  theme: ThemeTokens;
  /** Image load success callback */
  onImageLoadSuccess?: () => void;
  /** Image load error callback */
  onImageLoadError?: (error: Error) => void;
}

/**
 * UserAvatar Container State Interface
 */
export interface IUserAvatarContainerState {
  mounted: boolean;
  imageLoading: boolean;
  imageError: boolean;
  error: Error | null;
}

/**
 * UserAvatar Container Component
 * 
 * Enterprise container component that manages all user avatar business logic
 * including image loading, error handling, and user interactions.
 */
export class UserAvatarContainer extends PureComponent<IUserAvatarContainerProps, IUserAvatarContainerState> {

  static defaultProps: Partial<IUserAvatarContainerProps> = {
    size: 40,
    variant: 'default',
    responsive: false,
    testId: 'user-avatar-container',
    className: '',
  };

  constructor(props: IUserAvatarContainerProps) {
    super(props);
    
    this.state = {
      mounted: false,
      imageLoading: false,
      imageError: false,
      error: null
    };
  }

  /**
   * Component did mount lifecycle
   */
  override componentDidMount(): void {
    this.setState({ mounted: true });
    this.preloadImage();
  }

  /**
   * Component did update lifecycle
   * @param {IUserAvatarContainerProps} prevProps - Previous props
   */
  override componentDidUpdate(prevProps: IUserAvatarContainerProps): void {
    const { user } = this.props;
    const { user: prevUser } = prevProps;

    if (user?.avatar !== prevUser?.avatar) {
      this.preloadImage();
    }
  }

  /**
   * Component will unmount lifecycle
   */
  override componentWillUnmount(): void {
    this.cleanup();
  }

  /**
   * Preload avatar image to determine loading and error states
   */
  private preloadImage = (): void => {
    const { user } = this.props;
    const { imageError } = this.state;

    if (!user?.avatar || imageError) {
      return;
    }

    this.setState({ imageLoading: true, imageError: false });

    const img = new Image();
    
    img.onload = () => {
      this.setState({ 
        imageLoading: false, 
        imageError: false,
        error: null 
      });
      
      if (this.props.onImageLoadSuccess) {
        this.props.onImageLoadSuccess();
      }
    };

    img.onerror = () => {
      this.setState({ 
        imageLoading: false, 
        imageError: true,
        error: new Error('Failed to load avatar image')
      });
      
      if (this.props.onImageLoadError) {
        this.props.onImageLoadError(new Error('Failed to load avatar image'));
      }
    };

    img.src = user.avatar;
  };

  /**
   * Cleanup resources
   */
  private cleanup = (): void => {
    // Cancel any pending image loads if needed
  };

  /**
   * Handle image load event from pure component
   */
  private handleImageLoad = (): void => {
    this.setState({ imageLoading: false, imageError: false });
    
    if (this.props.onImageLoadSuccess) {
      this.props.onImageLoadSuccess();
    }
  };

  /**
   * Handle image error event from pure component
   */
  private handleImageError = (): void => {
    this.setState({ 
      imageLoading: false, 
      imageError: true,
      error: new Error('Failed to load avatar image')
    });
    
    if (this.props.onImageLoadError) {
      this.props.onImageLoadError(new Error('Failed to load avatar image'));
    }
  };

  /**
   * Retry loading the avatar image
   */
  public retryLoad = (): void => {
    this.setState({ imageError: false });
    this.preloadImage();
  };

  /**
   * Get current loading state
   */
  public isLoading = (): boolean => {
    return this.state.imageLoading;
  };

  /**
   * Get current error state
   */
  public hasError = (): boolean => {
    return this.state.imageError;
  };

  /**
   * Get error details
   */
  public getError = (): Error | null => {
    return this.state.error;
  };

  /**
   * Render UserAvatar container
   */
  override render(): ReactNode {
    const { theme, testId, className, onImageLoadSuccess, onImageLoadError, ...avatarProps } = this.props;
    const { mounted, imageLoading, imageError } = this.state;

    if (!theme) {
      throw new Error('UserAvatarContainer component requires a theme prop');
    }

    return (
      <UserAvatar
        {...avatarProps}
        theme={theme}
        testId={testId}
        className={className}
        mounted={mounted}
        imageLoading={imageLoading}
        imageError={imageError}
        onImageLoad={this.handleImageLoad}
        onImageError={this.handleImageError}
      />
    );
  }
}

export default UserAvatarContainer;
