/**
 * UserProfile Component Export - Enterprise Architecture
 * 
 * Clean barrel export for UserProfile component following
 * enterprise-grade class-based architecture patterns.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

// Component export
export { default } from './UserProfile';

// Interface exports
export type {
  IUserProfileProps,
  IUserProfileStyleConfig,
  IUserProfileState,
  UserProfileUser,
  UserProfileSocialLinks,
  UserProfileStats,
  UserProfilePreferences,
  UserProfileVariant,
  UserProfileLayout,
  UserProfileAction,
  UserProfileSection
} from './interfaces';

// Style exports
export {
  createUserProfileStyles,
  createResponsiveStyles,
  createUserProfileAnimations
} from './styles';
