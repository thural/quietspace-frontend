/**
 * TwoFactorAuth Component Export
 * 
 * Clean barrel export for TwoFactorAuth component following
 * decoupled architecture patterns with proper interface/style separation.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

export { default } from './TwoFactorAuth';
export type { ITwoFactorAuthProps, ITwoFactorAuthState } from './interfaces/ITwoFactorAuth';
export {
    createTwoFactorAuthContainerStyles,
    createTwoFactorAuthInputStyles,
    createTwoFactorAuthButtonStyles,
    TwoFactorAuthContainer,
    InputStyles,
    ButtonStyles
} from './styles/TwoFactorAuth.styles';
