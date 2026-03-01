/**
 * Tabs Component Export - Enterprise Architecture
 * 
 * Clean barrel export for Tabs component following
 * enterprise-grade class-based architecture patterns.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

// Component export
export { default } from './Tabs';

// Interface exports
export type {
  ITabsProps,
  ITabsStyleConfig,
  ITabsState,
  TabItem
} from './interfaces';

// Style exports
export {
  createTabsStyles,
  createTabsContainerStyles,
  createTabsListStyles,
  createTabItemStyles,
  createTabsContentStyles,
  createTabPanelStyles,
  createScrollIndicatorStyles,
  createResponsiveStyles
} from './styles';
