/**
 * Avatar Component Export - Revolutionary Atomic Architecture
 * 
 * Revolutionary barrel export for atomic Avatar components following
 * enterprise-grade class-based architecture patterns with maximum code reuse.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

// Legacy component export for backward compatibility
export { Avatar } from './Avatar';

// Revolutionary atomic components - Tree-shakable exports
export { default as BaseAvatar } from './Avatar.base';
export { default as InteractiveAvatar } from './Avatar.interactive';

// Revolutionary atomic interfaces - Single Responsibility Principle
export type {
    IBaseAvatarProps,
    AvatarVariant,
    AvatarSize,
    AvatarFallback
} from './interfaces/IAvatar.base';
export type { IInteractiveAvatarProps } from './interfaces/IAvatar.interactive';

// Legacy interface exports for backward compatibility
export type {
    IAvatarProps,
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
