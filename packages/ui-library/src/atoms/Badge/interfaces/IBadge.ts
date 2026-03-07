/**
 * Unified Badge Component Interface
 * 
 * Revolutionary atomic interface with complete generalized patterns
 * for maximum code reuse and SOLID compliance.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type { ThemeTokens } from '@quiet-space/core-theming';
import type { IBaseBadgeProps } from './IBadge.base';
import type { IInteractiveBadgeProps } from './IBadge.interactive';

/**
 * Unified Badge Component Props - Complete Capabilities
 * Combines all atomic interfaces for maximum functionality
 * 
 * REVOLUTIONARY: Complete badge with all capabilities
 * - IBaseBadgeProps: All display functionality
 * - IInteractiveBadgeProps: All interaction functionality
 * 
 * Tree-shakable: Import only needed atomic interfaces
 */
export interface IBadgeProps extends
  IBaseBadgeProps,
  IInteractiveBadgeProps {
  // Inherits ALL functionality from atomic interfaces:
  // - Display: badgeVariant, badgeSize, count, maxCount, showZero, dot, position, color, backgroundColor, absolute, bordered
  // - Accessibility: ariaLabel, ariaDescribedBy, role, tabIndex
  // - Interaction: All event handlers from generalized interfaces
  // - Component-specific: Additional badge-specific properties
}

/**
 * Legacy BadgeProps interface for backward compatibility
 * @deprecated Use IBadgeProps instead
 */
export interface BadgeProps extends IBadgeProps { }
