/**
 * Compatibility layer for core module migration
 * 
 * Provides backward compatibility for critical hooks during the transition period.
 * This ensures no functionality is lost when removing old core modules.
 */

// Re-export useFeatureAuth from the old location temporarily
export { useFeatureAuth, useEnterpriseAuth } from '../core/hooks/useAuthentication';

// Re-export other critical hooks that might be missing
export { useDIContainer } from '../shared/ui/components/providers/DIProvider';

// Re-export core hooks that are still used
export { 
  useCacheInvalidation,
  useCustomQuery,
  useCustomMutation,
  useCustomInfiniteQuery
} from '../core/hooks/services/migrationUtils';

/**
 * Temporary compatibility note:
 * 
 * This file ensures backward compatibility during the core module migration.
 * Once all imports are updated to use the new @quiet-space/core-* packages,
 * this file can be removed.
 * 
 * Current status:
 * - useFeatureAuth: Still in old location, needs to be moved to core-authentication package
 * - useDIContainer: Needs to be moved to core-dependency-injection package  
 * - Core hooks: Need to be moved to appropriate packages or created as utilities
 */
