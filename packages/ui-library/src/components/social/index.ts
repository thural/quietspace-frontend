/**
 * Social Components Index
 * 
 * Exports all social-related UI components from the shared UI library.
 * These components provide reusable social media patterns with enterprise patterns.
 */

// Social components
export { default as PostCard } from './PostCard';
export { default as PostCardContainer } from './PostCard/PostCardContainer';
export { default as MessageCard } from './MessageCard';
export { default as CommentCard } from './CommentCard';

// Component types
export type { IPostCardProps, Post } from './PostCard/PostCard';
export type { IPostCardContainerProps, IPostCardContainerState } from './PostCard/PostCardContainer';
export type { IMessageCardProps } from './MessageCard/interfaces/IMessageCard';
export type { ICommentCardProps } from './CommentCard/interfaces/ICommentCard';

// Styles
export * from './PostCard.styles';
export * from './MessageCard.styles';
export * from './CommentCard.styles';
