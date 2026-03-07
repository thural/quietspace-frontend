/**
 * Consolidated Avatar Component Interfaces
 * 
 * Unified TypeScript interfaces for the Avatar component that consolidates
 * all features from atoms/Avatar, components/Avatar, and components/display/Avatar
 * implementations with comprehensive JSDoc documentation.
 * 
 * @author QuietSpace UI Library
 * @version 3.0.0
 */

import { ThemeTokens } from "@quiet-space/core-theming";
import { BaseComponentProps } from "../../../types";
import type { ComponentSize } from "../../../utils/types";
import type { RefObject, ReactNode } from 'react';

/**
 * Avatar variant options for different visual styles
 */
export type AvatarVariant = 'circle' | 'square' | 'rounded';

/**
 * Avatar size options using standardized component sizes
 */
export type AvatarSize = ComponentSize | number;

/**
 * Avatar state interface for component lifecycle management
 */
export interface IAvatarState {
    /** Whether the avatar image has failed to load */
    hasError?: boolean;
    /** Loading state for async operations */
    isLoading?: boolean;
    /** Error information if image loading fails */
    error?: Error | null;
    /** Additional error details from React error boundary */
    errorInfo?: any;
}

/**
 * Avatar style configuration options
 */
export interface IAvatarStyleConfig {
    /** Custom background color override */
    backgroundColor?: string;
    /** Custom border radius override */
    customRadius?: string;
    /** Whether to show hover effects */
    showHover?: boolean;
    /** Whether to show loading state */
    showLoading?: boolean;
    /** Custom transition duration */
    transitionDuration?: string;
    /** Custom border width */
    borderWidth?: string;
    /** Custom border color */
    borderColor?: string;
}

/**
 * User entity interface for avatar integration
 */
export interface User {
    /** User first name */
    firstName?: string;
    /** User last name */
    lastName?: string;
    /** User username */
    username?: string;
    /** User avatar image URL */
    avatar?: string;
    /** Custom avatar background color */
    avatarBackgroundColor?: string;
    /** Custom avatar text color */
    avatarTextColor?: string;
    /** Whether user is online */
    isOnline?: boolean;
    /** Whether user is away */
    isAway?: boolean;
}

/**
 * Avatar status indicator options
 */
export type AvatarStatus = 'online' | 'away' | 'offline' | 'busy';

/**
 * Consolidated Avatar component props interface
 * 
 * Merges all features from atoms/Avatar, components/Avatar, components/display/Avatar,
 * and components/user/UserAvatar implementations with enterprise-grade TypeScript support.
 */
export interface IAvatarProps extends Omit<BaseComponentProps, 'ref' | 'id'> {
    /** Image source URL for avatar */
    src?: string;
    /** Alt text for accessibility and fallback content */
    alt?: string;
    /** Avatar size using ComponentSize enum or pixel value */
    size?: AvatarSize;
    /** Avatar visual variant (circle, square, rounded) */
    variant?: AvatarVariant;
    /** Custom border radius override */
    radius?: string;
    /** Custom background color for placeholder */
    color?: string;
    /** Custom fallback content (overrides initials) */
    children?: ReactNode;
    /** React ref for DOM element access */
    ref?: RefObject<HTMLDivElement>;
    /** Unique identifier for the avatar */
    id?: string;
    /** Theme tokens object for styling */
    theme?: ThemeTokens;
    /** Whether the avatar image has an error */
    hasError?: boolean;
    /** Error handler for image loading failures */
    onError?: (event: React.SyntheticEvent<HTMLImageElement, Event>) => void;
    /** Loading handler for image loading */
    onLoad?: (event: React.SyntheticEvent<HTMLImageElement, Event>) => void;
    /** Style configuration options */
    styleConfig?: IAvatarStyleConfig;
    /** Whether to show initials when no image */
    showInitials?: boolean;
    /** Maximum number of initials to display */
    maxInitials?: number;
    /** Custom initials text (overrides alt text) */
    initials?: string;
    /** Whether avatar is clickable */
    clickable?: boolean;
    /** Click handler for avatar */
    onClick?: (event: React.MouseEvent<HTMLDivElement>) => void;
    /** Focus handler for avatar */
    onFocus?: (event: React.FocusEvent<HTMLDivElement>) => void;
    /** Blur handler for avatar */
    onBlur?: (event: React.FocusEvent<HTMLDivElement>) => void;
    /** Keyboard handler for avatar */
    onKeyDown?: (event: React.KeyboardEvent<HTMLDivElement>) => void;
    /** ARIA label for accessibility */
    ariaLabel?: string;
    /** Whether avatar is disabled */
    disabled?: boolean;
    /** Custom CSS class names */
    className?: string;
    /** Test ID for testing purposes */
    testId?: string;

    // UserAvatar integration features
    /** User entity containing avatar data and display information */
    user?: User;
    /** Avatar status indicator */
    status?: AvatarStatus;
    /** Whether to show status indicator */
    showStatus?: boolean;
    /** Whether to enable responsive sizing for mobile devices */
    responsive?: boolean;
    /** Component mounted state from container */
    mounted?: boolean;
    /** Image loading status from container */
    imageLoading?: boolean;
    /** Image load error status from container */
    imageError?: boolean;
    /** Image load handler from container */
    onImageLoad?: () => void;
    /** Image error handler from container */
    onImageError?: () => void;
}

/**
 * Avatar component theme tokens interface
 */
export interface IAvatarThemeTokens {
    /** Avatar size mappings */
    sizes: {
        xs: string;
        sm: string;
        md: string;
        lg: string;
        xl: string;
    };
    /** Avatar radius mappings */
    radius: {
        circle: string;
        square: string;
        rounded: string;
    };
    /** Default colors */
    colors: {
        primary: string;
        text: string;
        background: string;
        border: string;
    };
    /** Animation settings */
    animation: {
        duration: string;
        easing: string;
    };
}

/**
 * Avatar component event handlers interface
 */
export interface IAvatarEventHandlers {
    /** Image error handler */
    onError?: (event: React.SyntheticEvent<HTMLImageElement, Event>) => void;
    /** Image load handler */
    onLoad?: (event: React.SyntheticEvent<HTMLImageElement, Event>) => void;
    /** Click handler */
    onClick?: (event: React.MouseEvent<HTMLDivElement>) => void;
    /** Focus handler */
    onFocus?: (event: React.FocusEvent<HTMLDivElement>) => void;
    /** Blur handler */
    onBlur?: (event: React.FocusEvent<HTMLDivElement>) => void;
    /** Keyboard handler */
    onKeyDown?: (event: React.KeyboardEvent<HTMLDivElement>) => void;
}

/**
 * Avatar component rendering options interface
 */
export interface IAvatarRenderOptions {
    /** Whether to render as image */
    renderAsImage?: boolean;
    /** Whether to render as placeholder */
    renderAsPlaceholder?: boolean;
    /** Whether to render loading state */
    renderLoading?: boolean;
    /** Whether to render error state */
    renderError?: boolean;
    /** Custom placeholder content */
    customPlaceholder?: ReactNode;
    /** Custom loading indicator */
    customLoading?: ReactNode;
    /** Custom error display */
    customError?: ReactNode;
}

/**
 * Consolidated Avatar component full interface
 * 
 * Combines all props, state, and configuration options for the unified
 * Avatar component implementation.
 */
export interface IAvatarComponent extends IAvatarProps {
    /** Component state management */
    state: IAvatarState;
    /** Event handlers */
    handlers: IAvatarEventHandlers;
    /** Rendering options */
    renderOptions: IAvatarRenderOptions;
    /** Style configuration */
    styleConfig: IAvatarStyleConfig;
}
