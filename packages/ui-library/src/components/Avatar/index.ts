/**
 * Avatar Component Barrel Exports
 * 
 * Provides clean exports for the unified Avatar component
 * and related utilities.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */

// Main unified Avatar component
export { default as Avatar } from './Avatar';

// Interfaces and types
export type { IAvatarProps, IAvatarState, ComponentSize, AvatarVariant } from './interfaces';

// Styles utilities
export { 
  createAvatarContainerStyles, 
  createAvatarImageStyles, 
  createAvatarPlaceholderStyles,
  getAvatarSize,
  getAvatarRadius,
  AVATAR_SIZE_MAP
} from './styles';

// Deprecated components for backward compatibility
export { 
  DeprecatedAtomsAvatar, 
  DeprecatedDisplayAvatar 
} from './deprecated';
