/**
 * Consolidated User Avatar Component Export
 * 
 * Clean barrel export for the consolidated UserAvatar component that combines
 * the best features from multiple avatar implementations.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

export { default } from './ConsolidatedUserAvatar';
export type { IConsolidatedUserAvatarProps, IConsolidatedUserAvatarState } from './interfaces/IConsolidatedUserAvatar';
export {
    createUserAvatarContainerStyles,
    createUserAvatarImageStyles,
    createUserAvatarTextStyles,
    createUserAvatarStatusStyles,
    createUserAvatarResponsiveStyles
} from './styles/ConsolidatedUserAvatar.styles';
