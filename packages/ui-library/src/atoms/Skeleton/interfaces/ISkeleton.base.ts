/**
 * Base Skeleton Component Interface
 * 
 * Revolutionary atomic interface with generalized patterns
 * for maximum code reuse and SOLID compliance.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type { ThemeTokens } from '@quiet-space/core-theming';
import type {
    IPureComponentProps
} from '../../../shared/base/BaseClassComponent.types';
import type {
    IDisplayConfig
} from '../../../shared/interfaces/component-patterns';
import type { ComponentSize } from '../../../utils/types';

/**
 * Skeleton variant types
 */
export type SkeletonVariant = 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info';

/**
 * Skeleton size types
 */
export type SkeletonSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

/**
 * Skeleton shape types
 */
export type SkeletonShape = 'text' | 'rectangular' | 'circular' | 'rounded' | 'square' | 'pill' | 'avatar' | 'image' | 'button' | 'input' | 'card' | 'list' | 'table' | 'circle' | 'rect';

/**
 * Skeleton animation types
 */
export type SkeletonAnimation = 'pulse' | 'wave' | 'fade' | 'shimmer' | 'blink' | 'slide' | 'rotate' | 'scale' | 'none';

/**
 * Skeleton loading states
 */
export type SkeletonLoadingState = 'loading' | 'ready' | 'error' | 'success';

/**
 * Base Skeleton Component Props - Single Responsibility: Skeleton Display Only
 * Uses generalized interfaces for maximum code reuse
 * 
 * PERFECT: Extends generalized interfaces with component-specific properties
 * - IPureComponentProps: id, className, testId, children, theme, onClick, style, aria-label, role
 * - IDisplayConfig: value, label, description, placeholder, showLabel, showDescription, formatValue
 * - Component-specific: loading, shape, variant, size, animation, width, height, rows, paragraph
 */
export interface IBaseSkeletonProps extends
    IPureComponentProps,        // id, className, testId, children, theme, onClick, style, aria-label, role
    IDisplayConfig {            // value, label, description, placeholder, showLabel, showDescription, formatValue
    /** Whether skeleton is active/visible */
    loading?: boolean;

    /** Skeleton shape/type */
    shape?: SkeletonShape;

    /** Skeleton variant for visual styling */
    variant?: SkeletonVariant;

    /** Skeleton size */
    size?: SkeletonSize;

    /** Skeleton animation type */
    animation?: SkeletonAnimation;

    /** Skeleton width */
    width?: number | string;

    /** Skeleton height */
    height?: number | string;

    /** Number of skeleton rows (for text shape) */
    rows?: number;

    /** Whether to show paragraph skeleton */
    paragraph?: boolean;

    /** Number of paragraph lines */
    paragraphLines?: number;

    /** Whether to show title skeleton */
    title?: boolean;

    /** Title width (percentage or pixels) */
    titleWidth?: number | string;

    /** Whether to show avatar skeleton */
    avatar?: boolean;

    /** Avatar size */
    avatarSize?: number | string;

    /** Avatar shape */
    avatarShape?: 'circle' | 'square' | 'rounded';

    /** Whether to show image skeleton */
    image?: boolean;

    /** Image width */
    imageWidth?: number | string;

    /** Image height */
    imageHeight?: number | string;

    /** Whether to show button skeleton */
    button?: boolean;

    /** Button width */
    buttonWidth?: number | string;

    /** Button height */
    buttonHeight?: number | string;

    /** Whether to show input skeleton */
    input?: boolean;

    /** Input width */
    inputWidth?: number | string;

    /** Input height */
    inputHeight?: number | string;

    /** Whether to show card skeleton */
    card?: boolean;

    /** Card width */
    cardWidth?: number | string;

    /** Card height */
    cardHeight?: number | string;

    /** Whether to show list skeleton */
    list?: boolean;

    /** Number of list items */
    listItems?: number;

    /** Whether to show table skeleton */
    table?: boolean;

    /** Number of table rows */
    tableRows?: number;

    /** Number of table columns */
    tableColumns?: number;

    /** Whether skeleton is circular */
    circular?: boolean;

    /** Whether skeleton is rounded */
    rounded?: boolean;

    /** Border radius for skeleton */
    borderRadius?: number | string;

    /** Background color for skeleton */
    backgroundColor?: string;

    /** Highlight color for skeleton */
    highlightColor?: string;

    /** Whether skeleton is active (animated) */
    active?: boolean;

    /** Animation duration in milliseconds */
    animationDuration?: number;

    /** Animation delay in milliseconds */
    animationDelay?: number;

    /** Animation iteration count */
    animationIteration?: number | 'infinite';

    /** Whether skeleton is responsive */
    responsive?: boolean;

    /** Breakpoint for responsive behavior */
    breakpoint?: 'sm' | 'md' | 'lg' | 'xl';

    /** Whether skeleton is centered */
    centered?: boolean;

    /** Whether skeleton is inline */
    inline?: boolean;

    /** Whether skeleton is block */
    block?: boolean;

    /** Whether skeleton is flex */
    flex?: boolean;

    /** Whether skeleton is grid */
    grid?: boolean;

    /** Grid columns */
    gridColumns?: number;

    /** Grid gap */
    gridGap?: number | string;

    /** Container size */
    containerSize?: ComponentSize;

    /** Override theme for proper typing */
    theme: ThemeTokens;
}
