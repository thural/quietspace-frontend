/**
 * Sidebar Organism Barrel Export
 * 
 * Enterprise-grade sidebar component with complete exports
 * following modular architecture patterns.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

// Main component export
export { default as Sidebar } from './Sidebar';

// Interface exports
export type {
  ISidebarProps,
  ISidebarState,
  ISidebarItem,
  ISidebarSection,
  ISidebarLayout,
  ISidebarThemeTokens,
  ISidebarAnimation,
  ISidebarResponsive
} from './interfaces';

// Style exports
export {
  createSidebarStyles,
  createSidebarItemStyles,
  createResponsiveStyles,
  createSidebarSectionStyles,
  createSidebarSectionTitleStyles,
  createSidebarDividerStyles
} from './styles';
