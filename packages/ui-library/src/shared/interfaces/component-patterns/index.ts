/**
 * Shared Component Pattern Interfaces
 * 
 * Enterprise-grade reusable interfaces for common component patterns
 * that can be applied across any similar components to increase code reuse
 * and better adhere to DRY principles.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

// Base component interfaces
export type { IBaseComponentProps, IThemedComponentProps, IDisplayComponentProps, IInteractiveComponentProps } from './base-component';

// Layout pattern interfaces
export type { ILayoutConfig, IGridConfig, IFlexConfig } from './layout-patterns';

// Interaction pattern interfaces
export type {
  IInteractionConfig,
  IAnimationConfig,
  IEventHandlers,
  IClickInteractionConfig,
  IHoverInteractionConfig,
  ITouchInteractionConfig
} from './interaction-patterns';

// State pattern interfaces
export type { IStateConfig, ILoadingConfig, IValidationConfig } from './state-patterns';

// Display pattern interfaces
export type { IDisplayConfig, IIconConfig, ITextConfig } from './display-patterns';

// Responsive pattern interfaces
export type { IResponsiveConfig, IBreakpointConfig } from './responsive-patterns';

// Accessibility pattern interfaces
export type { IAccessibilityConfig, IAriaConfig } from './accessibility-patterns';

// Utility type exports
export type {
  ComponentVariant,
  ComponentSize,
  ComponentSpacing,
  ComponentAnimation,
  ComponentInteraction
} from './utility-types';
