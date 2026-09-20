import { EVENT, eventOn } from '@/core/events/DomainEvents.js';
import { AccessControlService, accessControlService, createMockAccessControlService } from './AccessControlService.js';

export { AccessControlService, accessControlService, createMockAccessControlService };

export function registerAccessModule(registry) {
  registry.register('accessControl', accessControlService);

  eventOn(EVENT.USER_SIGNED_IN, (e) => {
    accessControlService.setClaims(e.detail);
  });

  eventOn(EVENT.USER_SIGNED_OUT, () => {
    accessControlService.clearClaims();
  });
}

export function registerAccessModuleMock(registry) {
  const mock = createMockAccessControlService();
  registry.register('accessControl', mock);
  return mock;
}

export default accessControlService;