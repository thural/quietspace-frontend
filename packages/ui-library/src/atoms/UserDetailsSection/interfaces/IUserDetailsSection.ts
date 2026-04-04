/**
 * Complete UserDetailsSection Component Interface
 * 
 * Unified interface combining all user details section capabilities
 * for maximum flexibility and reusability.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type { IBaseUserDetailsSectionProps } from './IUserDetailsSection.base';
import type { IInteractiveUserDetailsSectionProps } from './IUserDetailsSection.interactive';

/**
 * Complete UserDetailsSection component interface
 * Combines all user details section capabilities
 */
export interface IUserDetailsSectionProps extends 
    IBaseUserDetailsSectionProps,
    IInteractiveUserDetailsSectionProps {
    // Complete user details section with all capabilities
}

// Re-export base and interactive interfaces for convenience
export type { IBaseUserDetailsSectionProps } from './IUserDetailsSection.base';
export type { IInteractiveUserDetailsSectionProps } from './IUserDetailsSection.interactive';
