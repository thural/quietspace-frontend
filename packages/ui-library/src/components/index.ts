/**
 * Shared UI Components Index
 * 
 * Simplified exports for UI library components without legacy dependencies.
 */

// Import newly created components
import TextInput from './forms/TextInput';
import TitleInput from './forms/TitleInput';
import LikeToggle from './social/LikeToggle';
import DislikeToggle from './social/DislikeToggle';
import CommentToggle from './social/CommentToggle';
import FormControls from './forms/FormControls';

// Export new components
export {
    TextInput,
    TitleInput,
    LikeToggle,
    DislikeToggle,
    CommentToggle,
    FormControls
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
