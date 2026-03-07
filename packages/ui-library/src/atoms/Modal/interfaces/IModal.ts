/**
 * Unified Modal Component Interface
 * 
 * Revolutionary atomic interface with complete generalized patterns
 * for maximum code reuse and SOLID compliance.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type { ThemeTokens } from '@quiet-space/core-theming';
import type { IBaseModalProps } from '../../../molecules/Modal/interfaces/IModal.base';
import type { IInteractiveModalProps } from '../../../molecules/Modal/interfaces/IModal.interactive';
import type { IAnimatedModalProps } from '../../../molecules/Modal/interfaces/IModal.animated';
import type { IDataModalProps } from '../../../molecules/Modal/interfaces/IModal.data';

/**
 * Unified Modal Component Props - Complete Capabilities
 * Combines all atomic interfaces for maximum functionality
 * 
 * REVOLUTIONARY: Complete modal with all capabilities
 * - IBaseModalProps: All display functionality
 * - IInteractiveModalProps: All interaction functionality
 * - IAnimatedModalProps: All animation functionality
 * - IDataModalProps: All data functionality
 * 
 * Tree-shakable: Import only needed atomic interfaces
 */
export interface IModalProps extends
  IBaseModalProps,
  IInteractiveModalProps,
  IAnimatedModalProps,
  IDataModalProps {
  // Inherits ALL functionality from atomic interfaces:
  // - Display: modalVariant, modalSize, modalPosition, title, subtitle, footer, header, closable, backdrop, backdropClosable, escapeClosable, open
  // - State: state, active, disabled, readonly, visible, error, success, warning, info, onStateChange
  // - Accessibility: ariaLabel, ariaDescribedBy, role, tabIndex
  // - Icons: icon, position, size, color, showIcon, spacing, onIconClick
  // - Interaction: All event handlers from generalized interfaces
  // - Animation: duration, easing, delay, repeat, animationVariant, animate
  // - Data: onDataFetch, dataState, data, autoRefresh, retry logic
  // - Component-specific: Additional modal-specific properties
}

/**
 * Legacy ModalProps interface for backward compatibility
 * @deprecated Use IModalProps instead
 */
export interface ModalProps extends IModalProps { }
