/**
 * Shared UI Components Index
 * 
 * Simplified exports for UI library components without legacy dependencies.
 */

// Import from UI library (new modular approach)
import {
    // Layout atoms
    BoxStyled,
    CenterContainer,
    FlexContainer,

    // Display atoms
    Avatar,
    Image,
    Loader,
    Skeleton,
    LoadingOverlay,

    // Form atoms
    Switch,
    PinInput,
    Progress,
    FileInput,
    CheckBox,
    CheckboxComponent,
    SwitchStyled,

    // Organisms
    Header,
    Card,
    Modal,
    Form,

    // Templates
    PageLayout,
    AuthLayout,

    // Types
    ComponentSize,
    ComponentVariant
} from '@quiet-space/ui-library';

// Re-export UI library components
export {
    // Layout atoms
    BoxStyled,
    CenterContainer,
    FlexContainer,

    // Display atoms
    Avatar,
    Image,
    Loader,
    Skeleton,
    LoadingOverlay,

    // Form atoms
    Switch,
    PinInput,
    Progress,
    FileInput,
    CheckBox,
    CheckboxComponent,
    SwitchStyled,

    // Organisms
    Header,
    Card,
    Modal,
    Form,

    // Templates
    PageLayout,
    AuthLayout,

    // Types
    ComponentSize,
    ComponentVariant
};

// Legacy exports for components not yet migrated
export * from './layout';
export * from './display';
export * from './forms';
export * from './navigation';
export * from './user';
export * from './feedback';
export * from './utility';

// Core exports not yet migrated
export { TokenRefreshProvider } from './TokenRefreshProvider';

// Export user components
export { AuthStatus } from './user/AuthStatus';
export { SecurityStatus } from './user/SecurityStatus';
export { AuthenticatedActions } from './user/AuthenticatedActions';

// Export utility components
export { MigrationInfo } from './utility/MigrationInfo';

// Legacy wildcard exports (deprecated - will be removed in next major version)
export * from './types';
export * from './utils';
