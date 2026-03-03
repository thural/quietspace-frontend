/**
 * Table of Contents - Molecule Components
 * 
 * Enterprise-grade table of contents components with document navigation,
 * scroll spy, and comprehensive search functionality.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

// Main components
export { default as TableOfContents } from './TableOfContents';

// TOC variants
export { default as SidebarTOC } from './SidebarTOC';

// Type exports
export type {
  ITableOfContentsProps,
  ITableOfContentsState,
  TOCItemType,
  TOCItemLevel,
  TOCVariant,
  TOCSize,
  TOCPosition,
  TOCItem,
  TOCConfig,
  ITOCItemProps,
  ITOCSearchProps,
  ITOCProgressProps,
  ScrollSpyConfig,
  IScrollSpyProps,
  IScrollSpyState,
  INavigationTreeProps,
  ISidebarTOCItem,
  ISidebarTOCProps
} from './interfaces/TableOfContents.types';

// Style exports
export {
  createTableOfContentsStyles,
  createTOCItemStyles,
  createTOCSearchStyles,
  createTOCProgressStyles,
  createNavigationTreeStyles
} from './styles/TableOfContents.styles';
