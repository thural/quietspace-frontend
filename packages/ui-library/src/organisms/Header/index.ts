/**
 * Header Component Index
 * 
 * Clean public API exports for the Header component.
 * Exports component, interfaces, and styles separately.
 */

// Component export
export { Header } from './Header';

// Interface exports
export type { IHeaderProps, IHeaderState, IHeaderNavItem, IHeaderUserMenu } from './interfaces';

// Style exports
export {
  headerContainerStyles,
  logoSectionStyles,
  navigationStyles,
  navItemStyles,
  actionsSectionStyles,
  searchContainerStyles,
  userMenuStyles,
  mobileMenuStyles,
  badgeStyles
} from './styles';
