/**
 * CommentWrapper Component Re-Export Compatibility Layer
 * 
 * Maintains backward compatibility while providing enhanced features
 * from the UI-Library CommentWrapper component.
 * 
 * @author QuietSpace Frontend Team
 * @version 4.1.0 - Enhanced with UI-Library integration
 */

// Re-export enhanced CommentWrapper from UI-Library
export {
  CommentWrapper,
  type ICommentData,
  type ICommentWrapperProps
} from '@quiet-space/ui-library';

// Legacy exports for backward compatibility
export type { CommentResponse } from './Comment';
