/**
 * Interactive UserDetailsSection Component Interface
 * 
 * Extends base user details section with comprehensive interaction patterns
 * for maximum reusability across different contexts.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type {
    IClickInteractionConfig
} from '../../../shared/interfaces/component-patterns';
import type { IBaseUserDetailsSectionProps, IUserDetailsData } from './IUserDetailsSection.base';

/**
 * Interactive UserDetailsSection component interface
 * Extends base user details section with interaction patterns
 */
export interface IInteractiveUserDetailsSectionProps extends 
    IBaseUserDetailsSectionProps,
    IClickInteractionConfig {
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
