/**
 * AuthContainer Component Export
 * 
 * Barrel export for AuthContainer component with enterprise architecture
 * 
 * @author QuietSpace Team
 * @version 1.0
 * @since 2026-02-20
 */

import AuthContainer from './AuthContainer';

// Export component as default
export default AuthContainer;

// Export types for consumers
export type { IAuthContainerProps, IAuthContainerState, AuthFormType } from './interfaces';

// Export styles for advanced customization
export * from './styles';
