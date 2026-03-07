/**
 * Interactive Container Component Interface
 * 
 * Revolutionary atomic interface with complete generalized patterns
 * for maximum code reuse and SOLID compliance.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type { IBaseContainerProps } from './IContainer.base';
import type { IEventHandlers } from '../../../shared/interfaces/component-patterns';
import type { MouseEvent, FocusEvent, KeyboardEvent } from 'react';

/**
 * Interactive Container Component Props - Single Responsibility: Interactive Display
 * Uses complete generalized interfaces for maximum code reuse
 * 
 * REVOLUTIONARY: Extends BaseContainerProps with interaction capabilities
 * - IBaseContainerProps: All display functionality including accessibility
 * - IEventHandlers: All event handling functionality (selectively included to avoid conflicts)
 * - Component-specific: Additional interaction-specific properties
 */
export interface IInteractiveContainerProps extends
    IBaseContainerProps {
    // Inherits ALL display functionality from IBaseContainerProps
    // Add additional event handlers (avoid conflicts with base interface)
    onMouseEnter?: (event: React.MouseEvent<HTMLDivElement>) => void;
    onMouseLeave?: (event: React.MouseEvent<HTMLDivElement>) => void;
    // Component-specific: Additional interaction-specific properties
    /** Whether container is interactive (clickable) */
    interactive?: boolean;
    /** Whether container is draggable */
    draggable?: boolean;
    /** Drag start handler */
    onDragStart?: (event: React.DragEvent<HTMLDivElement>) => void;
    /** Drag end handler */
    onDragEnd?: (event: React.DragEvent<HTMLDivElement>) => void;
    /** Animation complete callback */
    onAnimationComplete?: () => void;
    /** Animation start callback */
    onAnimationStart?: () => void;
}
