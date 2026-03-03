/**
 * Enhanced Navbar - Organism Component
 * 
 * Enterprise-grade enhanced navbar with multi-section navigation,
 * search integration, tooltips, and comprehensive responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

// Enhanced navbar component
export { default as EnhancedNavbar } from './EnhancedNavbar';

// Type exports
export type {
  IEnhancedNavbarProps,
  IEnhancedNavbarState,
  NavbarSection,
  NavbarSearchConfig,
  NavbarSearchSuggestion,
  NavbarTooltipConfig,
  NavbarNavigationSection,
  NavbarNotification,
  INavbarSearchProps,
  INavbarNavigationProps,
  INavbarUserMenuProps,
  INavbarNotificationPanelProps
} from './interfaces/EnhancedNavbar.types';

// Style exports
export {
  createEnhancedNavbarStyles,
  createNavbarContainerStyles,
  createNavbarSectionStyles,
  createNavbarSearchStyles,
  createNavbarTooltipStyles,
  createMobileMenuStyles
} from './styles/EnhancedNavbar.styles';
