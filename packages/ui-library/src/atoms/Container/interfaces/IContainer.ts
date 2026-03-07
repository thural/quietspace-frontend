/**
 * Unified Container Component Interface
 * 
 * Revolutionary atomic interface with complete generalized patterns
 * for maximum code reuse and SOLID compliance.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type { ThemeTokens } from '@quiet-space/core-theming';
import type { IBaseContainerProps } from './IContainer.base';
import type { IInteractiveContainerProps } from './IContainer.interactive';

/**
 * Unified Container Component Props - Complete Capabilities
 * Combines all atomic interfaces for maximum functionality
 * 
 * REVOLUTIONARY: Complete container with all capabilities
 * - IBaseContainerProps: All display functionality
 * - IInteractiveContainerProps: All interaction functionality
 * 
 * Tree-shakable: Import only needed atomic interfaces
 */
export interface IContainerProps extends
  IBaseContainerProps,
  IInteractiveContainerProps {
  // Inherits ALL functionality from atomic interfaces:
  // - Display: variant, size, padding, margin, maxWidth, minWidth, fullHeight, verticalAlign, horizontalAlign, overflow, backgroundColor, borderRadius, boxShadow, as
  // - Accessibility: ariaLabel, ariaDescribedBy, role, tabIndex
  // - Interaction: All event handlers from generalized interfaces
  // - Component-specific: Additional container-specific properties
}

/**
 * Legacy ContainerProps interface for backward compatibility
 * @deprecated Use IContainerProps instead
 */
export interface ContainerProps extends IContainerProps { }
