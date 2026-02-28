/**
 * Unified Tabs Component Index - Consolidated
 * 
 * Consolidates exports from all tabs implementations into a single
 * comprehensive index with clean exports and backward compatibility.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Consolidated
 */

// Main consolidated component
export { default as Tabs } from './Tabs.unified';
export type { 
  ITabsProps, 
  ITabsState, 
  ITabProps, 
  ITabsListProps, 
  ITabPanelProps, 
  TabColor, 
  TabVariant, 
  TabJustify 
} from './Tabs.unified';

// Backward compatibility exports
// Export the original implementations for migration compatibility
export { default as TabsOriginal } from '../../components/navigation/Tabs/Tabs';
export { default as TabsMolecule } from '../../molecules/Tabs/Tabs';

// Default export for convenience
export { default } from './Tabs.unified';
