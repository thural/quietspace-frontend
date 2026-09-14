/**
 * Conflict Resolution Strategies for Offline Queue
 * Determines how to resolve conflicts when queued mutations conflict with server state
 */

/**
 * @enum {string}
 * @readonly
 */
export const CONFLICT_STRATEGY = Object.freeze({
  /** Server timestamp wins - discard local mutation if server has newer data */
  SERVER_TIMESTAMP: 'SERVER_TIMESTAMP',
  
  /** Client override - force local mutation to win */
  CLIENT_OVERRIDE: 'CLIENT_OVERRIDE',
  
  /** Last write wins - based on timestamp comparison */
  LAST_WRITE: 'LAST_WRITE',
});

/**
 * Resolve conflict between local mutation and server response
 * @param {Object} mutation - Local mutation from queue
 * @param {Object} serverResponse - Server response with current state
 * @param {string} strategy - CONFLICT_STRATEGY value
 * @returns {Object} Resolution result
 *   - { action: 'discard' } - Discard local mutation
 *   - { action: 'apply', payload: Object } - Apply with modified payload
 *   - { action: 'retry' } - Requeue for later
 */
export function resolveConflict(mutation, serverResponse, strategy = CONFLICT_STRATEGY.SERVER_TIMESTAMP) {
  const serverTimestamp = serverResponse?.timestamp || serverResponse?.updatedAt || 0;
  const clientTimestamp = mutation.clientTimestamp || 0;

  switch (strategy) {
    case CONFLICT_STRATEGY.SERVER_TIMESTAMP:
      if (serverTimestamp > clientTimestamp) {
        return { action: 'discard', reason: 'Server has newer data' };
      }
      return { action: 'apply' };

    case CONFLICT_STRATEGY.CLIENT_OVERRIDE:
      return { action: 'apply' };

    case CONFLICT_STRATEGY.LAST_WRITE:
      if (clientTimestamp >= serverTimestamp) {
        return { action: 'apply' };
      }
      return { action: 'discard', reason: 'Server has newer data' };

    default:
      return { action: 'discard', reason: 'Unknown strategy' };
  }
}

export default CONFLICT_STRATEGY;