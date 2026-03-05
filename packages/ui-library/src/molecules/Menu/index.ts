/**
 * Menu Component Export - Revolutionary Atomic Architecture
 * 
 * Revolutionary barrel export for atomic Menu components following
 * enterprise-grade class-based architecture patterns with maximum code reuse.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

// Legacy component export for backward compatibility
export { default } from './Menu';

// Revolutionary atomic components - Tree-shakable exports
export { default as BaseMenu } from './Menu.base';
export { default as InteractiveMenu } from './Menu.interactive';

// Revolutionary atomic interfaces - Single Responsibility Principle
export type {
  IBaseMenuProps,
  MenuItem,
  MenuVariant,
  MenuSize,
  MenuMode,
  MenuTheme,
  MenuItemType
} from './interfaces/IMenu.base';
export type { IInteractiveMenuProps } from './interfaces/IMenu.interactive';

// Legacy interface exports for backward compatibility
export type {
  IMenuProps,
  IMenuStyleConfig,
  IMenuState,
  IMenuItem
} from './interfaces';

// Style exports
export {
  createMenuStyles,
  createResponsiveStyles,
  createMenuAnimations
} from './styles';
