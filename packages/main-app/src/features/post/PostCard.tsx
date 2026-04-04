/**
 * PostCard Component Re-Export Compatibility Layer
 * 
 * Maintains backward compatibility while providing enhanced features
 * from the UI-Library PostCard component.
 * 
 * @author QuietSpace Frontend Team
 * @version 4.1.0 - Enhanced with UI-Library integration
 */

// Re-export enhanced PostCard from UI-Library
export {
  PostCard,
  type IPostData,
  type IPostCardProps
} from '@quiet-space/ui-library';

// Legacy exports for backward compatibility
export type { IPostCardContainerProps } from './presentation/interfaces/IPostCardContainer';
