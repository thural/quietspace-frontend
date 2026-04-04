/**
 * Complete Header Component Interface
 * 
 * Unified interface combining all header capabilities
 * for maximum flexibility and reusability.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type { IBaseHeaderProps } from './IHeader.base';
import type { IInteractiveHeaderProps } from './IHeader.interactive';

/**
 * Complete Header component interface
 * Combines all header capabilities
 */
export interface IHeaderProps extends 
    IBaseHeaderProps,
    IInteractiveHeaderProps {
    // Complete header with all capabilities
}

// Re-export base and interactive interfaces for convenience
export type { IBaseHeaderProps } from './IHeader.base';
export type { IInteractiveHeaderProps } from './IHeader.interactive';
