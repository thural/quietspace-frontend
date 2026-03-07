/**
 * Unified Card Component Interface
 * 
 * Revolutionary atomic interface with complete generalized patterns
 * for maximum code reuse and SOLID compliance.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type { ThemeTokens } from '@quiet-space/core-theming';
import type { IBaseCardProps } from './ICard.base';
import type { IInteractiveCardProps } from './ICard.interactive';
import type { IAnimatedCardProps } from './ICard.animated';
import type { IDataCardProps } from './ICard.data';

/**
 * Unified Card Component Props - Complete Capabilities
 * Combines all atomic interfaces for maximum functionality
 * 
 * REVOLUTIONARY: Complete card with all capabilities
 * - IBaseCardProps: All display functionality
 * - IInteractiveCardProps: All interaction functionality
 * - IAnimatedCardProps: All animation functionality
 * - IDataCardProps: All data functionality
 * 
 * Tree-shakable: Import only needed atomic interfaces
 */
export interface ICardProps extends
  IBaseCardProps,
  IInteractiveCardProps,
  IAnimatedCardProps,
  IDataCardProps {
  // Inherits ALL functionality from atomic interfaces:
  // - Display: cardVariant, title, subtitle, footer, header, image, imageAlt, imagePosition, radius, shadow, border, padding
  // - State: state, active, disabled, readonly, visible, error, success, warning, info
  // - Accessibility: ariaLabel, ariaDescribedBy, role, tabIndex
  // - Icons: icon, position, size, color, showIcon, spacing, onIconClick
  // - Interaction: hoverable, clickable, selectable, selected, draggable, all event handlers
  // - Animation: duration, easing, delay, repeat, animationVariant, animate
  // - Data: onDataFetch, dataState, data, autoRefresh, retry logic
  // - Component-specific: interactionAnimation, interactionFeedback, etc.
}

/**
 * Legacy CardProps interface for backward compatibility
 * @deprecated Use ICardProps instead
 */
export interface CardProps extends ICardProps { }
