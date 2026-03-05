/**
 * Tooltip Component Export - Revolutionary Atomic Architecture
 * 
 * Revolutionary barrel export for atomic Tooltip components following
 * enterprise-grade class-based architecture patterns with maximum code reuse.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

// Revolutionary atomic components - Tree-shakable exports
export { default as BaseTooltip } from './Tooltip.base';
export { default as InteractiveTooltip } from './Tooltip.interactive';

// Revolutionary atomic interfaces - Single Responsibility Principle
export type { 
    IBaseTooltipProps, 
    TooltipPlacement, 
    TooltipTrigger, 
    TooltipVariant, 
    TooltipSize, 
    TooltipArrow 
} from './interfaces/ITooltip.base';
export type { IInteractiveTooltipProps } from './interfaces/ITooltip.interactive';
