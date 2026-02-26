/**
 * Navigation Components Index
 * 
 * Exports all navigation components from the shared UI library.
 * Includes Breadcrumb, Pagination, Menu, Sidebar, Tabs, and future navigation-related components.
 */

export { Breadcrumb } from './Breadcrumb';
export type { IBreadcrumbProps, IBreadcrumbItem, IBreadcrumbSeparator } from './Breadcrumb';

export { Pagination } from './Pagination';
export type { IPaginationConfig, IPaginationProps } from './Pagination';

export { Menu } from './Menu';
export type { IMenuProps, IMenuItem, IMenuState } from './Menu';

export { Sidebar } from './Sidebar';
export type { ISidebarProps, ISidebarSection, ISidebarState } from './Sidebar';

export { default as Tabs, Tab, TabsList, TabPanel } from './Tabs/Tabs';
export { default as TabsContainer } from './Tabs/TabsContainer';
export type {
    ITabsProps,
    ITabProps,
    ITabPanelProps,
    ITabsListProps
} from './Tabs/interfaces/ITabs';
export type {
    ITabsContainerProps,
    ITabsContainerState
} from './Tabs/TabsContainer';

export { default as SegmentedControl } from './SegmentedControl';
export { PureChatSidebar } from './PureChatSidebar';
export type { IPureChatSidebarProps, IChatItem, IChatStatus } from './PureChatSidebar';

export { default as TabNavigation } from './TabNavigation/TabNavigation';
export { default as TabNavigationContainer } from './TabNavigation/TabNavigationContainer';
export type {
    ITabNavigationProps,
    INavigationTab
} from './TabNavigation/interfaces/ITabNavigation';
export type {
    ITabNavigationContainerProps,
    ITabNavigationContainerState
} from './TabNavigation/TabNavigationContainer';

export { default as FilterTabs } from './FilterTabs/FilterTabs';
export { default as FilterTabsContainer } from './FilterTabs/FilterTabsContainer';
export type {
    IFilterTabsProps,
    IFilterTab
} from './FilterTabs/interfaces/IFilterTabs';
export type {
    IFilterTabsContainerProps,
    IFilterTabsContainerState
} from './FilterTabs/FilterTabsContainer';
