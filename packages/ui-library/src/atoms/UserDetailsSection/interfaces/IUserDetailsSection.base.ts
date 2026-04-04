/**
 * Base UserDetailsSection Component Interface
 * 
 * Revolutionary atomic interface with complete generalized patterns
 * for maximum code reuse and SOLID compliance.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type { ComponentSize } from '../../../utils/types';
import type {
    IPureComponentProps
} from '../../../shared/base/BaseClassComponent.types';
import type {
    IDisplayConfig,
    IStateConfig,
    ILoadingConfig,
    IAccessibilityConfig,
    IIconConfig,
    IClickInteractionConfig,
    IEventHandlers
} from '../../../shared/interfaces/component-patterns';

/**
 * UserDetailsSection size options
 */
export type UserDetailsSectionSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

/**
 * UserDetailsSection variant options for different visual styles
 */
export type UserDetailsSectionVariant = 'default' | 'compact' | 'detailed' | 'minimal';

/**
 * User data structure for UserDetailsSection
 */
export interface IUserDetailsData {
  id: string;
  username: string;
  bio?: string;
  avatar?: string;
  email?: string;
  followersCount?: number;
  isVerified?: boolean;
  settings?: {
    bio?: string;
  };
}

/**
 * Base UserDetailsSection component interface
 * Extends IPureComponentProps with user details-specific functionality
 */
export interface IBaseUserDetailsSectionProps extends 
    IPureComponentProps,
    IDisplayConfig,
    IIconConfig {
    /** User data to display */
    user: IUserDetailsData;
    /** UserDetailsSection variant */
    variant?: UserDetailsSectionVariant;
    /** UserDetailsSection size */
    size?: UserDetailsSectionSize;
    /** Whether to show avatar */
    showAvatar?: boolean;
    /** Whether to show username */
    showUsername?: boolean;
    /** Whether to show bio */
    showBio?: boolean;
    /** Whether to show verification badge */
    showVerification?: boolean;
    /** Whether to show follower count */
    showFollowers?: boolean;
    /** Maximum number of lines for bio text */
    maxBioLines?: number;
    /** Whether to show expand/collapse for long bio */
    showBioExpansion?: boolean;
    /** Whether to show error state */
    hasError?: boolean;
    /** Error message */
    errorMessage?: string;
    /** Loading state */
    isLoading?: boolean;
}

/**
 * Interactive UserDetailsSection component interface
 * Extends base user details section with interaction patterns
 */
export interface IInteractiveUserDetailsSectionProps extends 
    IBaseUserDetailsSectionProps,
    IClickInteractionConfig,
    IEventHandlers {
    /** Avatar click handler */
    onAvatarClick?: (user: IUserDetailsData) => void;
    /** Username click handler */
    onUsernameClick?: (user: IUserDetailsData) => void;
    /** Bio click handler */
    onBioClick?: (user: IUserDetailsData) => void;
    /** Follow button click handler */
    onFollowClick?: (user: IUserDetailsData) => void;
    /** Message button click handler */
    onMessageClick?: (user: IUserDetailsData) => void;
    /** Keyboard navigation support */
    keyboardNavigation?: boolean;
    /** Focus management */
    focusManagement?: boolean;
}

/**
 * Complete UserDetailsSection component interface
 * Combines all user details section capabilities
 */
export interface IUserDetailsSectionProps extends 
    IBaseUserDetailsSectionProps,
    IInteractiveUserDetailsSectionProps {
    // Complete user details section with all capabilities
}
