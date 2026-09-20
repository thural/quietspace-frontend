import { RateLimitService, rateLimitService, createMockRateLimitService } from './RateLimitService.js';

export { RateLimitService, rateLimitService, createMockRateLimitService };

export function registerRateLimitModule(registry) {
  registry.register('rateLimit', rateLimitService);
}

export function registerRateLimitModuleMock(registry) {
  const mock = createMockRateLimitService();
  registry.register('rateLimit', mock);
  return mock;
}

export default rateLimitService;