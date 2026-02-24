import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Size variants for Simple UserAvatar component
 */
export type UserAvatarSimpleSize = 'sm' | 'md' | 'lg';

/**
 * Props for Simple UserAvatar component
 * 
 * Enterprise avatar component with theme integration and flexible display options.
 * Supports image sources, fallback initials, and comprehensive customization.
 * 
 * @author QuietSpace UI Library Team
 * @version 2.0.0
 * @since 2023-01-01
 */
export interface IUserAvatarSimpleProps {
    /** Avatar image source URL */
    src?: string;

    /** User display name for fallback initials */
    name: string;

    /** Avatar size variant */
    size?: UserAvatarSimpleSize;

    /** Custom CSS class name */
    className?: string;

    /** Test ID for testing infrastructure */
    testId?: string;

    /** HTML element ID */
    id?: string;

    /** Click event handler */
    onClick?: (event: React.MouseEvent) => void;

    /** Custom inline styles */
    style?: React.CSSProperties;

    /** Alternative text for image accessibility */
    alt?: string;

    /** Theme tokens injection - REQUIRED for enterprise consistency */
    theme: ThemeTokens;
}

/**
 * State interface for Simple UserAvatar component
 */
export interface IUserAvatarSimpleState {
    /** Component mounted state */
    mounted: boolean;
}

/**
 * Default props for Simple UserAvatar component
 */
export interface IUserAvatarSimpleDefaultProps {
    size: UserAvatarSimpleSize;
}
