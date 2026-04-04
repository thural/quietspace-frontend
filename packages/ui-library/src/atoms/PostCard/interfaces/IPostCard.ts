/**
 * Complete PostCard Component Interface
 * 
 * Unified interface combining all post card capabilities
 * for maximum flexibility and reusability.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type { IBasePostCardProps } from './IPostCard.base';
import type { IInteractivePostCardProps } from './IPostCard.interactive';

/**
 * Complete PostCard component interface
 * Combines all post card capabilities
 */
export interface IPostCardProps extends 
    IBasePostCardProps,
    IInteractivePostCardProps {
    // Complete post card with all capabilities
}

// Re-export base and interactive interfaces for convenience
export type { IBasePostCardProps } from './IPostCard.base';
export type { IInteractivePostCardProps } from './IPostCard.interactive';
