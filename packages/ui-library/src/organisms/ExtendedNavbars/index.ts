/**
 * Extended Navbars - Advanced navigation components
 * 
 * Note: BottomNavbar temporarily excluded due to syntax errors
 */

// Main components
export { default as MinimalNavbar } from './MinimalNavbar';
export { default as SidebarNavbar } from './SidebarNavbar';
// export { default as BottomNavbar } from './BottomNavbar'; // Temporarily disabled
export { default as MegaNavbar } from './MegaNavbar';
export { default as CenteredNavbar } from './CenteredNavbar';
export { default as StickyNavbar } from './StickyNavbar';
export { default as TopNavbar } from './TopNavbar';

// Type exports
export type {
  ISidebarNavbarProps,
  ITopNavbarProps,
  IBottomNavbarProps,
  IMegaNavbarProps,
  ICenteredNavbarProps,
  IMinimalNavbarProps,
  IStickyNavbarProps,
  IExtendedNavbarState,
  ExtendedNavbarType,
  ExtendedNavbarVariant,
  ExtendedNavbarSize,
  ExtendedNavbarPosition,
  NavbarItem,
  ExtendedNavbarConfig
} from './interfaces/ExtendedNavbars.types';

// Style exports
export {
  createExtendedNavbarStyles,
  createNavbarItemStyles,
  createNavbarLogoStyles,
  createNavbarSearchStyles,
  createNavbarUserMenuStyles
} from './styles/ExtendedNavbars.styles';
