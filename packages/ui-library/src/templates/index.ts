/**
 * Templates - Page-level layouts
 * 
 * Atomic design level 4: Page-level objects that place components into a layout.
 * These are page-level layouts that combine organisms and molecules.
 */

// Layout templates
export { default as PageLayout, type IPageLayoutProps } from './PageLayout';

// Form page template
export { default as FormPage, type IFormPageProps } from './FormPage';

// Dashboard layout template
export { default as DashboardLayout, type IDashboardLayoutProps } from './DashboardLayout';

// Settings page template
export { default as SettingsPage, type ISettingsPageProps } from './SettingsPage';

// Modal page template
export { default as ModalPage, type IModalPageProps } from './ModalPage';

// Authentication templates
export { AuthLayout, type IAuthLayoutProps } from './AuthLayout';

// Import interfaces for factory functions
import type { IPageLayoutConfig } from './PageLayout';
import type { IFormPageConfig } from './FormPage';
import type { IDashboardLayoutConfig } from './DashboardLayout';
import type { ISettingsPageConfig } from './SettingsPage';
import type { IModalPageConfig } from './ModalPage';

// Template factory functions
export const createPageLayout = (config: IPageLayoutConfig) => ({
    config,
    type: 'page-layout' as const
});

export const createFormPage = (config: IFormPageConfig) => ({
    config,
    type: 'form-page' as const
});

export const createDashboardLayout = (config: IDashboardLayoutConfig) => ({
    config,
    type: 'dashboard-layout' as const
});

export const createSettingsPage = (config: ISettingsPageConfig) => ({
    config,
    type: 'settings-page' as const
});

export const createModalPage = (config: IModalPageConfig) => ({
    config,
    type: 'modal-page' as const
});

// Default template configurations
export const defaultPageLayoutConfig: Partial<IPageLayoutConfig> = {
    showHeader: true,
    showSidebar: false,
    showFooter: true,
    fluid: false,
    maxWidth: '1200px',
    padding: 'lg',
    showBackdrop: false
};

export const defaultFormPageConfig: Partial<IFormPageConfig> = {
    showNavigation: false,
    showSidebar: false,
    showFooter: false,
    layout: 'single-column',
    loading: false,
    readOnly: false,
    submissionState: 'idle',
    showBreadcrumbs: false
};

export const defaultDashboardLayoutConfig: Partial<IDashboardLayoutConfig> = {
    showHeader: true,
    showSidebar: true,
    showFooter: true,
    layout: 'grid',
    gridColumns: 12,
    gridGap: 'md',
    draggableWidgets: false,
    resizableWidgets: false,
    padding: 'lg',
    maxWidth: '1400px'
};

export const defaultSettingsPageConfig: Partial<ISettingsPageConfig> = {
    showHeader: true,
    showSidebar: true,
    showFooter: true,
    tabOrientation: 'horizontal',
    tabVariant: 'default',
    showSaveButtons: true,
    showResetButtons: false,
    layout: 'sidebar',
    padding: 'lg',
    maxWidth: '1000px'
};

export const defaultModalPageConfig: Partial<IModalPageConfig> = {
    showHeader: true,
    showSidebar: false,
    showFooter: true,
    stacking: 'stack',
    maxModals: 3,
    baseZIndex: 1000,
    showControls: true,
    showQueueIndicator: true,
    padding: 'lg',
    showBackdrop: true,
    backdropBlur: 'md'
};
