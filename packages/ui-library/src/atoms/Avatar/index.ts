/**
 * Avatar Component Export - Hybrid Component Architecture
 * 
 * Hybrid barrel export combining inheritance-based development with 
 * composition-based production optimization for maximum benefits.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Hybrid Component Architecture
 */

// Legacy component export for backward compatibility
export { default } from './Avatar';

// 🏗️ Hybrid Architecture Components - Inheritance-based for Development
export { default as BaseAvatar } from './Avatar.base';
export { default as InteractiveAvatar } from './Avatar.interactive';
export { default as DataAvatar } from './Avatar.data';

// 📦 Production Components - Composition-based for Performance
export { default as Avatar } from './Avatar.unified';

// Combined components - Common feature combinations
// export { default as InteractiveDataAvatar } from './Avatar.interactive-data'; // TODO: Create if needed

// 🏗️ Hybrid Architecture Interfaces - Development Components
export type { IBaseAvatarState } from './Avatar.base';
export type { IBaseAvatarProps } from './interfaces/IAvatar.base';
export type { IInteractiveAvatarProps } from './interfaces/IAvatar.interactive';
export type { IDataAvatarProps, IDataAvatarState } from './interfaces/IAvatar.data';
export type { IInteractiveAvatarState } from './Avatar.interactive';

// 📦 Production Interfaces - Performance Components
export type { IAvatarProps, IAvatarState } from './Avatar.unified';

// Combined component interfaces
// export type { IInteractiveDataAvatarProps, IInteractiveDataAvatarState } from './Avatar.interactive-data'; // TODO: Create if needed

// Legacy interface exports for backward compatibility
export type {
    IAvatarProps as ILegacyAvatarProps,
    ComponentSize
} from './interfaces';

// Style exports
export {
    createAvatarContainerStyles,
    createAvatarImageStyles,
    createAvatarPlaceholderStyles,
    getAvatarSize,
    getAvatarRadius
} from './styles';
