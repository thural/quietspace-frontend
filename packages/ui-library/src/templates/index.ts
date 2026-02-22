/**
 * Templates - Page-level layouts
 * 
 * Atomic design level 4: Page-level objects that place components into a layout.
 * These are page-level layouts that combine organisms and molecules.
 */

// Layout templates
export { default as PageLayout, type IPageLayoutProps } from './PageLayout';

// Authentication templates
export { AuthLayout, type IAuthLayoutProps } from './AuthLayout';

// More templates will be added here as they are migrated
// export { default as DashboardLayout, type IDashboardLayoutProps } from './DashboardLayout';
// export { default as SettingsLayout, type ISettingsLayoutProps } from './SettingsLayout';
// export { default as ErrorLayout, type IErrorLayoutProps } from './ErrorLayout';
