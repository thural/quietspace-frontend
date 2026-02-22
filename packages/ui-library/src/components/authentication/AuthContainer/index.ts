/**
 * AuthContainer Component Export
 * 
 * Clean barrel export for AuthContainer component following
 * decoupled architecture patterns with proper interface/style separation.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

export { default } from './AuthContainer';
export type { IAuthContainerProps, IAuthContainerState } from './interfaces/IAuthContainer';
export {
    createAuthContainerStyles,
    createGreetingSectionStyles,
    createBrandTitleStyles,
    createPrimaryTextStyles,
    createSecondaryTextStyles,
    createFormContainerStyles,
    createSecurityMonitorStyles,
    AuthContainerStyles
} from './styles/AuthContainer.styles';
