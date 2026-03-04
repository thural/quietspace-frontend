/**
 * Shared Utils Index
 * 
 * Exports all shared utilities for the UI library.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

// Re-export from main utils for consistency
export * from '../../utils';

// Shared-specific utilities will be added here
export const MigrationInfo = {
  version: '1.0.0',
  migrated: false,
  lastMigration: null
};
