/**
 * Complete CommentWrapper Component Interface
 * 
 * Unified interface combining all comment wrapper capabilities
 * for maximum flexibility and reusability.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type { IBaseCommentWrapperProps } from './ICommentWrapper.base';
import type { IInteractiveCommentWrapperProps } from './ICommentWrapper.interactive';

/**
 * Complete CommentWrapper component interface
 * Combines all comment wrapper capabilities
 */
export interface ICommentWrapperProps extends 
    IBaseCommentWrapperProps,
    IInteractiveCommentWrapperProps {
    // Complete comment wrapper with all capabilities
}

// Re-export base and interactive interfaces for convenience
export type { IBaseCommentWrapperProps } from './ICommentWrapper.base';
export type { IInteractiveCommentWrapperProps } from './ICommentWrapper.interactive';
