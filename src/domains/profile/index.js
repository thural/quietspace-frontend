import { ProfileService, profileService } from './services/ProfileService.js';
import { UserService, userService } from './services/UserService.js';

export { ProfileService, profileService };
export { UserService, userService };

export function registerProfileServices(registry) {
  registry.register('profile', profileService);
  registry.register('user', userService);
}
