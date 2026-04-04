/**
 * FeedContainer Component Re-Export Compatibility Layer
 * 
 * Maintains backward compatibility while providing enhanced features
 * from the UI-Library FeedContainer component.
 * 
 * @author QuietSpace Frontend Team
 * @version 4.1.0 - Enhanced with UI-Library integration
 */

// Re-export enhanced FeedContainer from UI-Library
export {
  FeedContainer,
  type IFeedItem,
  type IFeedData,
  type IFeedContainerProps,
  type FeedContainerLayout,
  type FeedContainerSize
} from '@quiet-space/ui-library';

// Legacy exports for backward compatibility
export type { IFeedContainerProps as IFeedContainerContainerProps } from './presentation/interfaces/IFeedContainer';
