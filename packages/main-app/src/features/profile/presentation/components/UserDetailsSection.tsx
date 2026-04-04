/**
 * UserDetailsSection Component Re-Export Compatibility Layer
 * 
 * Maintains backward compatibility while providing enhanced features
 * from the UI-Library UserDetailsSection component.
 * 
 * @author QuietSpace Frontend Team
 * @version 4.1.0 - Enhanced with UI-Library integration
 */

// Re-export enhanced UserDetailsSection from UI-Library
export {
  UserDetailsSection,
  type IUserDetailsData,
  type IUserDetailsSectionProps,
  type UserDetailsSectionSize,
  type UserDetailsSectionVariant
} from '@quiet-space/ui-library';

// Legacy exports for backward compatibility
export type { IUserDetailsSectionProps as IUserDetailsSectionContainerProps } from './presentation/interfaces/IUserDetailsSection';
