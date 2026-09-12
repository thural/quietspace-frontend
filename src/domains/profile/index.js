import { ProfileService } from './services/ProfileService.js';
import { UserService } from './services/UserService.js';

export { ProfileService };
export { UserService };

export async function registerProfileServices(registry) {
  registry.register('profile', new (await import('./services/ProfileService.js')).ProfileService());
  registry.register('user', new (await import('./services/UserService.js')).UserService());
}