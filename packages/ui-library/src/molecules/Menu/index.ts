/**
 * Menu Component Export - Enterprise Architecture
 * 
 * Clean barrel export for Menu component following
 * enterprise-grade class-based architecture patterns.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

// Component export
export { default } from './Menu';

// Interface exports
export type {
  IMenuProps,
  IMenuStyleConfig,
  IMenuState,
  IMenuItem,
  MenuVariant,
  MenuMode,
  MenuTheme
} from './interfaces';

// Style exports
export {
  createMenuStyles,
  createResponsiveStyles,
  createMenuAnimations
} from './styles';
