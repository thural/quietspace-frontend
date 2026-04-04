/**
 * Complete FeedContainer Component Interface
 * 
 * Unified interface combining all feed container capabilities
 * for maximum flexibility and reusability.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type { IBaseFeedContainerProps } from './IFeedContainer.base';
import type { IInteractiveFeedContainerProps } from './IFeedContainer.interactive';

/**
 * Complete FeedContainer component interface
 * Combines all feed container capabilities
 */
export interface IFeedContainerProps extends 
    IBaseFeedContainerProps,
    IInteractiveFeedContainerProps {
    // Complete feed container with all capabilities
}

// Re-export base and interactive interfaces for convenience
export type { IBaseFeedContainerProps } from './IFeedContainer.base';
export type { IInteractiveFeedContainerProps } from './IFeedContainer.interactive';
