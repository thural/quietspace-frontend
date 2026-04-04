/**
 * PostCard Component Interfaces
 * 
 * Revolutionary atomic interface architecture for PostCard components
 * with complete generalized patterns and maximum reusability.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

// Base interfaces
export type { IBasePostCardProps } from './IPostCard.base';

// Interactive interfaces
export type { IInteractivePostCardProps } from './IPostCard.interactive';

// Unified interfaces
export type { IPostCardProps } from './IPostCard';

// Type exports
export type { 
    PostCardVariant, 
    PostCardSize, 
    PostCardLayout, 
    IPostAuthor, 
    IPostMedia, 
    IPostAction, 
    IPostData 
} from './IPostCard.base';
