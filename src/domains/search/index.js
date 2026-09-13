import { SearchService, searchService } from './services/SearchService.js';
import { useSearchStore } from './stores/useSearchStore.js';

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

  /** Unmount: clear ephemeral search caches */
  async unmount(registry) {
    // Clear any ephemeral search state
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