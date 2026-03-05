/**
 * FlexContainer Component Export - Revolutionary Atomic Architecture
 * 
 * Revolutionary barrel export for atomic FlexContainer component following
 * enterprise-grade class-based architecture patterns with maximum code reuse.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

// Revolutionary atomic components - Tree-shakable exports
export { default as BaseFlexContainer } from './FlexContainer.base';
export { default as InteractiveFlexContainer } from './FlexContainer.interactive';

// Revolutionary atomic interfaces - Single Responsibility Principle
export type {
    IBaseFlexContainerProps,
    FlexDirection,
    FlexWrap,
    JustifyContent,
    AlignItems,
    AlignContent
} from './interfaces/IFlexContainer.base';
export type { IInteractiveFlexContainerProps } from './interfaces/IFlexContainer.interactive';
