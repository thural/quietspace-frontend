/**
 * Interface for CommentContainer component
 * 
 * Enterprise-grade interface following SOLID principles with:
 * - Single responsibility for comment container props
 * - Interface segregation with focused interfaces
 * - Dependency inversion with theme tokens requirement
 * - Business logic integration patterns
 * 
 * @author QuietSpace Team
 * @version 1.0.0
 * @since 2026-02-24
 */

import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { IBaseComponentProps } from '@/shared/components/base/BaseClassComponent';

/**
 * Comment data interface
 * 
 * Defines the structure for comment data
 * with explicit typing for enterprise validation.
 */
export interface ICommentData {
  /** Comment text content */
  text: string;

  /** Post ID the comment belongs to */
  postId: string;

  /** Author ID who created the comment */
  authorId: string;

  /** Comment creation timestamp */
  createdAt: string;

  /** Optional timestamp for tracking */
  timestamp?: string;
}

/**
 * Comment service interface
 * 
 * Defines the contract for comment services
 * following dependency inversion principle.
 */
export interface ICommentService {
  /**
   * Creates a new comment
   * 
   * @param {ICommentData} commentData - Comment data
   * @returns {Promise<void>} Promise that resolves on successful comment creation
   * @throws {Error} When comment creation fails
   */
  createComment(commentData: ICommentData): Promise<void>;

  /**
   * Gets comments for a post
   * 
   * @param {string} postId - Post ID
   * @returns {Promise<ICommentData[]>} Promise that resolves with comments
   */
  getComments(postId: string): Promise<ICommentData[]>;

  /**
   * Updates an existing comment
   * 
   * @param {string} commentId - Comment ID
   * @param {ICommentData} commentData - Updated comment data
   * @returns {Promise<ICommentData>} Promise that resolves with updated comment
   */
  updateComment(commentId: string, commentData: ICommentData): Promise<ICommentData>;

  /**
   * Deletes a comment
   * 
   * @param {string} commentId - Comment ID
   * @returns {Promise<void>} Promise that resolves on successful deletion
   */
  deleteComment(commentId: string): Promise<void>;
}

/**
 * Form data interface for comment container
 * 
 * Defines the structure of form data managed
 * by the CommentContainer component state.
 */
export interface IFormData {
  /** Comment text content */
  text: string;
}

/**
 * Validation errors interface
 * 
 * Defines the structure for field validation errors
 * with optional properties for flexible error handling.
 */
export interface IValidationErrors {
  /** Comment text validation error message */
  text?: string;
}

/**
 * Props interface for CommentContainer component
 * 
 * Enterprise-grade props interface with comprehensive documentation
 * and required theme tokens for consistency.
 * 
 * This component contains ALL business logic for comments.
 */
export interface ICommentContainerProps extends IBaseComponentProps {
  /** Theme tokens for styling - REQUIRED for enterprise consistency */
  theme: ThemeTokens;

  /** Comment service instance - optional for dependency injection */
  commentService?: ICommentService;

  /** Post ID for the comment */
  postId?: string;

  /** Author ID for the comment */
  authorId?: string;

  /** Additional CSS classes for custom styling */
  className?: string;

  /** Test ID for testing infrastructure */
  testId?: string;

  /** On successful comment submission callback */
  onSubmitSuccess?: (comment: ICommentData) => void;

  /** On comment submission error callback */
  onSubmitError?: (error: Error) => void;

  /** Custom submit handler - overrides default service behavior */
  onSubmit?: (formData: IFormData) => Promise<void> | void;

  /** Input change handler */
  onChange?: (formData: IFormData) => void;

  /** Show cancel button in form */
  showCancelButton?: boolean;

  /** Cancel button handler */
  onCancel?: () => void;

  /** Initial form data for pre-filling */
  initialData?: Partial<IFormData>;

  /** Loading state override */
  isLoading?: boolean;

  /** Error state override */
  error?: string | null;

  /** Form validation errors */
  validationErrors?: Partial<IValidationErrors>;

  /** Children elements for additional content */
  children?: ReactNode;
}

/**
 * State interface for CommentContainer component
 * 
 * Enterprise-grade state interface with comprehensive
 * state management for comment flow.
 */
export interface ICommentContainerState {
  /** Current form data */
  formData: IFormData;

  /** Comment submission in progress state */
  isLoading: boolean;

  /** Comment submission error state */
  isError: boolean;

  /** Error message for display */
  error: string | null;

  /** Field-specific validation errors */
  validationErrors: Partial<IValidationErrors>;
}
