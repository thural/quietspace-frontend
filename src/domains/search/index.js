import { SearchService, searchService } from './services/SearchService.js';
import { useSearchStore } from './stores/useSearchStore.js';
import { EVENT, onTyped, emitTyped } from '@/core/EventBus.js';

/** @typedef {Object} SearchQueryChangedPayload
 *  @property {string} query
 *  @property {string} type
 */

/** @typedef {Object} SearchResultsUpdatedPayload
 *  @property {string} query
 *  @property {Array} results
 */

// Domain Event Dictionary
export const SEARCH_EVENTS = Object.freeze({
  QUERY_CHANGED: 'search:query:changed',
  RESULTS_UPDATED: 'search:results:updated',
});

export const SEARCH_EVENT_PAYLOADS = Object.freeze({
  [SEARCH_EVENTS.QUERY_CHANGED]: /** @type {SearchQueryChangedPayload} */ ({}),
  [SEARCH_EVENTS.RESULTS_UPDATED]: /** @type {SearchResultsUpdatedPayload} */ ({}),
});

// Typed emit/subscribe helpers
export function emitSearch(eventName, payload) { return emitTyped(eventName, payload); }
export function onSearch(eventName, handler) { return onTyped(eventName, handler); }

/** @type {import('@/core/events/DomainEvents').DomainModule} */
export const searchDomainModule = {
  /** Initialize: register all domain services in ServiceRegistry */
  init(registry) {
    registerSearchServices(registry);
  },

  /** Mount: hydrate search caches if needed */
  async mount(registry) {
    // Search doesn't need persistent connections
  },

  /** Unmount: clear ephemeral search caches, abort L2 services */
  async unmount(registry) {
    // Clear any ephemeral search state
    
    // Abort L2 services
    const services = registry.getAll();
    [services.search].forEach(s => s?.abort?.());
  },

  /** Reset: full cleanup for sign-out */
  async reset(registry) {
    await this.unmount(registry);
    useSearchStore.getState().reset();
  },
};

export default searchDomainModule;

export { SearchService, searchService };
export { useSearchStore };

export function registerSearchServices(registry) {
  registry.register('search', searchService);
}