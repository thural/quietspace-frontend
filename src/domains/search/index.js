import { SearchService, searchService } from './services/SearchService.js';

export { SearchService, searchService };

export function registerSearchServices(registry) {
  registry.register('search', searchService);
}
