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

// Header variants
export { default as TabbedHeader } from './TabbedHeader';
export { default as SearchHeader } from './SearchHeader';
export { default as UserHeader } from './UserHeader';
export { default as ActionHeader } from './ActionHeader';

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
  HeaderSize,
  ITabItem,
  ITabbedHeaderProps,
  ISearchSuggestion,
  ISearchHeaderProps,
  INotificationItem,
  IUserHeaderProps,
  IActionItem,
  IActionHeaderProps
} from './interfaces';

// Style exports
export {
  createHeaderStyles,
  createResponsiveStyles,
  createHeaderAnimations
} from './styles';
