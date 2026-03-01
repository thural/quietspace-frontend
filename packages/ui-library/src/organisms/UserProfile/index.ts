/**
 * UserProfile Organism Barrel Export
 * 
 * Enterprise-grade user profile component with complete exports
 * following modular architecture patterns.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

// Main component export
export { default as UserProfile } from './UserProfile';

// Interface exports
export type {
  IUserProfileProps,
  IUserProfileState,
  IUserProfileData,
  IUserProfileStats,
  IUserProfileMedia,
  IUserProfilePost,
  IUserProfileSocial,
  IUserProfileLayout,
  IUserProfileThemeTokens,
  IUserProfileResponsive
} from './interfaces';

// Style exports
export {
  createUserProfileStyles,
  createProfileHeaderStyles,
  createProfileContentStyles,
  createProfileStatsStyles,
  createProfileActionsStyles,
  createResponsiveStyles
} from './styles';
