/**
 * Consolidated User Avatar Component Interface
 * 
 * Defines contract for the consolidated UserAvatar component that combines
 * the best features from multiple avatar implementations.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { IBaseComponentProps } from '../../base/BaseClassComponent';

/**
 * User data interface for consolidated avatar
 */
export interface IConsolidatedUser {
    id?: string;
    username?: string;
    firstName?: string;
    lastName?: string;
    email?: string;
    avatar?: string;
    status?: 'online' | 'offline' | 'away' | 'busy' | 'invisible';
}

/**
 * Consolidated User Avatar component props interface
 */
export interface IConsolidatedUserAvatarProps extends IBaseComponentProps {
    /** User data object */
    user?: IConsolidatedUser | null;
    /** Avatar size variant */
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | number;
    /** Avatar shape variant */
    shape?: 'circle' | 'square' | 'rounded';
    /** Whether to show online status indicator */
    showStatus?: boolean;
    /** Whether to show user name */
    showName?: boolean;
    /** Whether to show username */
    showUsername?: boolean;
    /** Click handler */
    onClick?: () => void;
}

/**
 * Consolidated User Avatar component state interface
 */
export interface IConsolidatedUserAvatarState {
    /** Image loading state */
    isImageLoading: boolean;
    /** Image error state */
    isImageError: boolean;
    /** Hover state */
    isHovered: boolean;
}
