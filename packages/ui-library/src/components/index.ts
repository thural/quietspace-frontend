/**
 * Shared UI Components Index
 * 
 * Now imports from the modular UI library while maintaining
 * backward compatibility during the migration period.
 */

// Import from UI library (new modular approach)
import {
    // Layout atoms
    Container,
    BoxStyled,
    CenterContainer,
    FlexContainer,

    // Typography atoms
    Text,
    Title,

    // Display atoms
    Avatar,
    Image,
    Loader,
    Skeleton,
    LoadingOverlay,

    // Form atoms
    Button,
    Switch,
    PinInput,
    Progress,
    FileInput,
    CheckBox,
    CheckboxComponent,
    SwitchStyled,
    EnterpriseInput,

    // Organisms
    Header,
    Card,
    Modal,
    Form,

    // Templates
    PageLayout,
    AuthLayout,

    // Theme utilities
    useTheme,
    useThemeTokens,

    // Theme token helpers
    ThemeTokenHelper,
    ThemedComponent,
    ThemeTokenMixin,
    ComponentSize,
    ComponentVariant,

    // Types
    ThemeTokens,
    ColorTokens,
    TypographyTokens,
    SpacingTokens,
    ShadowTokens,
    BreakpointTokens,
    RadiusTokens,
    AnimationTokens,
    EnhancedTheme
} from '@quiet-space/ui-library';

// Re-export UI library components
export {
    // Layout atoms
    Container,
    BoxStyled,
    CenterContainer,
    FlexContainer,

    // Typography atoms
    Text,
    Title,

    // Display atoms
    Avatar,
    Image,
    Loader,
    Skeleton,
    LoadingOverlay,

    // Form atoms
    Button,
    Switch,
    PinInput,
    Progress,
    FileInput,
    CheckBox,
    CheckboxComponent,
    SwitchStyled,
    EnterpriseInput,

    // Organisms
    Header,
    Card,
    Modal,
    Form,

    // Templates
    PageLayout,
    AuthLayout,

    // Theme utilities
    useTheme,
    useThemeTokens,

    // Theme token helpers
    ThemeTokenHelper,
    ThemedComponent,
    ThemeTokenMixin,
    ComponentSize,
    ComponentVariant,

    // Types
    ThemeTokens,
    ColorTokens,
    TypographyTokens,
    SpacingTokens,
    ShadowTokens,
    BreakpointTokens,
    RadiusTokens,
    AnimationTokens,
    EnhancedTheme
};

// Legacy exports for components not yet migrated
// These will be removed as migration completes
export * from './layout';
export * from './display';
export * from './forms';
export * from './navigation';
export * from './user';
export * from './feedback';
export * from './utility';

// Core exports not yet migrated
export { TokenRefreshProvider } from './TokenRefreshProvider';

// New enterprise components (highlighted for easy access)
export { default as EnterpriseInput } from './forms/EnterpriseInput';
export { default as LoadingSpinner } from './feedback/LoadingSpinner';
export { default as UserProfileAvatar } from './user/UserProfileAvatar';

// Export user components
export { AuthStatus } from './user/AuthStatus';
export { SecurityStatus } from './user/SecurityStatus';
export { AuthenticatedActions } from './user/AuthenticatedActions';

// Export utility components
export { default as MigrationInfo } from './utility/MigrationInfo';

// Theme integration - Clean API (re-export from UI library)
export type {
    ThemeTokens,
    ColorTokens,
    TypographyTokens,
    SpacingTokens,
    ShadowTokens,
    BreakpointTokens,
    RadiusTokens,
    AnimationTokens
} from '@quiet-space/ui-library';

export type {
    EnhancedTheme
} from '@quiet-space/ui-library';

// Essential hooks for UI integration (re-export from UI library)
export {
    useTheme,
    useThemeTokens
} from '@quiet-space/ui-library';

// Theme token helpers for class-based components (re-export from UI library)
export {
    ThemeTokenHelper,
    ThemedComponent,
    ThemeTokenMixin,
    ComponentSize,
    ComponentVariant
} from '@quiet-space/ui-library';

// Legacy wildcard exports (deprecated - will be removed in next major version)
export * from './types';
export * from './utils';
