/**
 * RSD UI Library Entry Point
 * 
 * React Strict DOM (RSD) multiplatform component exports.
 * Provides universal component API across web, mobile, and desktop platforms.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - RSD Multiplatform Architecture
 */

// 🚀 RSD Multiplatform Components
export { Button as RsdButton, type IButtonProps as IRsdButtonProps, type IButtonState as IRsdButtonState } from './atoms/Button/Button.rsd';

// 🎯 RSD Shared Infrastructure
export { BaseClassComponent, type IBaseComponentProps, type IBaseComponentState } from './shared/base/BaseClassComponent';
export { ColorTokens, SpacingTokens, RadiusTokens, TypographyTokens } from './shared/themes/tokens';

// 📦 Default export for convenience
export { Button as default } from './atoms/Button/Button.rsd';
