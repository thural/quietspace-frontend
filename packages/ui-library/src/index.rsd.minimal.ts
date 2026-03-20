/**
 * RSD UI Library Minimal Entry Point
 * 
 * Minimal React Strict DOM (RSD) exports for optimized bundle size.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - RSD Multiplatform Architecture
 */

// 🚀 RSD Multiplatform Components
export { Button as RsdButton, type IButtonProps as IRsdButtonProps, type IButtonState as IRsdButtonState } from './atoms/Button/Button.rsd';

// 🎯 RSD Shared Infrastructure
export { BaseClassComponent, type IBaseComponentProps, type IBaseComponentState } from './shared/base/BaseClassComponent';

// 📦 Default export for convenience
export { Button as default } from './atoms/Button/Button.rsd';
