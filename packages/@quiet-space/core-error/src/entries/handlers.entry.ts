/**
 * Core Error Handlers Entry Point
 *
 * Exports error handling and processing utilities.
 * Provides access to error management functionality.
 */

// Error handlers
export * from '../internal/handlers/index';

// Error utilities
export { getErrorStatistics as getErrorStatisticsUtils } from '../internal/utils/index';
