/**
 * Space Component Export - Revolutionary Atomic Architecture
 * 
 * Revolutionary barrel export for atomic Space component following
 * enterprise-grade class-based architecture patterns with maximum code reuse.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

// Revolutionary atomic components - Tree-shakable exports
export { default as BaseSpace } from './Space.base';
export { default as InteractiveSpace } from './Space.interactive';

// Revolutionary atomic interfaces - Single Responsibility Principle
export type {
    IBaseSpaceProps,
    SpaceDirection,
    SpaceSize,
    SpaceAlignment
} from './interfaces/ISpace.base';
export type { IInteractiveSpaceProps } from './interfaces/ISpace.interactive';
