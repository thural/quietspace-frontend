/**
 * Extended Navbars - Organism Components
 * 
 * Enterprise-grade extended navbar components with comprehensive navigation
 * variants, search functionality, and user menu integration.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

// Main components
export { default as SidebarNavbar } from './SidebarNavbar';
export { default as TopNavbar } from './TopNavbar';
export { default as BottomNavbar } from './BottomNavbar';
export { default as MegaNavbar } from './MegaNavbar';
export { default as CenteredNavbar } from './CenteredNavbar';
export { default as MinimalNavbar } from './MinimalNavbar';
export { default as StickyNavbar } from './StickyNavbar';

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
