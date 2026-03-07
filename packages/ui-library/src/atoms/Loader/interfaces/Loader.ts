/**
 * Unified Loader Component Interface
 * 
 * Revolutionary atomic interface with complete generalized patterns
 * for maximum code reuse and SOLID compliance.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../../utils/types';
import type { IBaseLoaderProps } from './Loader.base';
import type { IInteractiveLoaderProps } from './Loader.interactive';

/**
 * Unified Loader Component Props - Complete Capabilities
 * Combines all atomic interfaces for maximum functionality
 * 
 * REVOLUTIONARY: Complete loader with all capabilities
 * - IBaseLoaderProps: All display functionality
 * - IInteractiveLoaderProps: All interaction functionality
 * 
 * Tree-shakable: Import only needed atomic interfaces
 */
export interface ILoaderProps extends
    IBaseLoaderProps,
    IInteractiveLoaderProps {
    // Inherits ALL functionality from atomic interfaces:
    // - Display: size, color, borderWidth
    // - Accessibility: ariaLabel, ariaDescribedBy, role, tabIndex
    // - Interaction: All event handlers from generalized interfaces
    // - Component-specific: Additional loader-specific properties
}

/**
 * Legacy LoaderProps interface for backward compatibility
 * @deprecated Use ILoaderProps instead
 */
export interface LoaderProps extends ILoaderProps { }
