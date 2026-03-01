/**
 * Avatar Component Export - Enterprise Architecture
 * 
 * Clean barrel export for Avatar component following
 * enterprise-grade class-based architecture patterns.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

// Component export
export { default as Avatar } from './Avatar';

// Interface exports
export type {
  IAvatarProps,
  IAvatarStyleConfig,
  IAvatarState,
  AvatarShape
} from './interfaces';

// Style exports
export {
  createAvatarStyles,
  createStatusStyles,
  createBadgeStyles,
  createResponsiveStyles
} from './styles';
