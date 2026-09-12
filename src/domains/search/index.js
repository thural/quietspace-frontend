import { SearchService } from './services/SearchService.js';

export { SearchService };

export function registerSearchServices(registry) {
  registry.register('search', new SearchService());
}