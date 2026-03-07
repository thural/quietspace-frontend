/**
 * Interactive Loader Component Interface
 * 
 * Revolutionary atomic interface with complete generalized patterns
 * for maximum code reuse and SOLID compliance.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type { IBaseLoaderProps } from './Loader.base';

/**
 * Interactive Loader Component Props - Single Responsibility: Interactive Display
 * Uses complete generalized interfaces for maximum code reuse
 * 
 * REVOLUTIONARY: Extends BaseLoaderProps with interaction capabilities
 * - IBaseLoaderProps: All display functionality including accessibility
 * - Component-specific: Additional interaction-specific properties
 */
export interface IInteractiveLoaderProps extends
    IBaseLoaderProps {
    // Inherits ALL display functionality from IBaseLoaderProps
    // Component-specific: Additional interaction-specific properties
    /** Whether loader is interactive (clickable) */
    interactive?: boolean;
    /** Click handler (overrides base onClick) */
    onLoaderClick?: (event: React.MouseEvent<HTMLDivElement>) => void;
    /** Animation complete callback */
    onAnimationComplete?: () => void;
    /** Animation start callback */
    onAnimationStart?: () => void;
}
