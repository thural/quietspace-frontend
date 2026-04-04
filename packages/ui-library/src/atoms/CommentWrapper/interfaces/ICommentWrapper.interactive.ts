/**
 * Interactive CommentWrapper Component Interface
 * 
 * Extends base comment wrapper with comprehensive interaction patterns
 * for maximum reusability across different contexts.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type {
    IClickInteractionConfig
} from '../../../shared/interfaces/component-patterns';
import type { IBaseCommentWrapperProps, ICommentData } from './ICommentWrapper.base';

/**
 * Interactive CommentWrapper component interface
 * Extends base comment wrapper with interaction patterns
 */
export interface IInteractiveCommentWrapperProps extends
    IBaseCommentWrapperProps,
    IClickInteractionConfig {
    /** Like action handler */
    onLike?: (commentId: string) => void;
    /** Reply action handler */
    onReply?: (commentId: string) => void;
    /** Edit action handler */
    onEdit?: (commentId: string) => void;
    /** Delete action handler */
    onDelete?: (commentId: string) => void;
    /** Author click handler */
    onAuthorClick?: (authorId: string) => void;
    /** Comment click handler */
    onCommentClick?: (comment: ICommentData) => void;
    /** Keyboard navigation support */
    keyboardNavigation?: boolean;
    /** Focus management */
    focusManagement?: boolean;
}
