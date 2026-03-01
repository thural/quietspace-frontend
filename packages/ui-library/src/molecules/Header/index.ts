/**
 * Header Component Export - Enterprise Architecture
 * 
 * Clean barrel export for Header component following
 * enterprise-grade class-based architecture patterns.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

// Component export
export { default } from './Header';

// Interface exports
export type {
  IHeaderProps,
  IHeaderStyleConfig,
  IHeaderState,
  HeaderNavigationItem,
  HeaderUser,
  HeaderAction,
  HeaderVariant,
  HeaderLayout,
  HeaderSize
} from './interfaces';

// Style exports
export {
  createHeaderStyles,
  createResponsiveStyles,
  createHeaderAnimations
} from './styles';
