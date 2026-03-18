/**
 * Minimal RSD Entry Point for Testing
 * 
 * Only includes the RSD Button component to avoid
 * TypeScript errors from existing codebase
 */

// 🚀 RSD Multiplatform Components
export { Button as RsdButton, type IButtonProps as IRsdButtonProps, type IButtonState as IRsdButtonState } from './atoms/Button/Button.rsd';

// 🎯 RSD Shared Infrastructure
export { BaseClassComponent, type IBaseComponentProps, type IBaseComponentState } from './shared/base/BaseClassComponent';
export { ColorTokens, SpacingTokens, RadiusTokens, TypographyTokens } from './shared/themes/tokens';

// 📦 Default export for convenience
export { Button as default } from './atoms/Button/Button.rsd';
