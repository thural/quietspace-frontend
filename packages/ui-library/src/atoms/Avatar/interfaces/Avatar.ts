/**
 * Unified Avatar Component Interface
 * 
 * Revolutionary atomic interface with complete generalized patterns
 * for maximum code reuse and SOLID compliance.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../../utils/types';
import type { ReactNode } from 'react';
import type { IBaseAvatarProps } from './IAvatar.base';
import type { IInteractiveAvatarProps } from './IAvatar.interactive';
import type { IDataAvatarProps } from './IAvatar.data';

/**
 * Unified Avatar Component Props - Complete Capabilities
 * Combines all atomic interfaces for maximum functionality
 * 
 * REVOLUTIONARY: Complete avatar with all capabilities
 * - IBaseAvatarProps: All display functionality
 * - IInteractiveAvatarProps: All interaction functionality
 * - IDataAvatarProps: All data functionality
 * 
 * Note: IAnimatedAvatarProps will be added when created
 * 
 * Tree-shakable: Import only needed atomic interfaces
 */
export interface IAvatarProps extends
    IBaseAvatarProps,
    IInteractiveAvatarProps,
    IDataAvatarProps {
    // Inherits ALL functionality from atomic interfaces:
    // - Display: avatarVariant, avatarSize, src, alt, fallback, fallbackText, backgroundColor, textColor, borderColor, borderWidth, showStatus, statusColor, statusPosition
    // - Accessibility: ariaLabel, ariaDescribedBy, role, tabIndex
    // - Interaction: All event handlers from generalized interfaces
    // - Data: onDataFetch, dataState, data, autoRefresh, retry logic
    // - Component-specific: Additional avatar-specific properties
}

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
