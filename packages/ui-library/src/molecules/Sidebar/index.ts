/**
 * Sidebar Component Export - Enterprise Architecture
 * 
 * Clean barrel export for Sidebar component following
 * enterprise-grade class-based architecture patterns.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

// Component export
export { default } from './Sidebar';

// Interface exports
export type {
  ISidebarProps,
  ISidebarStyleConfig,
  ISidebarState,
  SidebarItem,
  SidebarSection,
  SidebarVariant,
  SidebarLayout,
  SidebarPosition
} from './interfaces';

// Style exports
export {
  createSidebarStyles,
  createResponsiveStyles,
  createSidebarAnimations
} from './styles';
