// Architecture test: DomainModule contract verification
// Verifies that every domain facade (src/domains/*/index.js) exports a default
// object implementing the DomainModule contract with init, mount, unmount, reset methods.

import { describe, it, expect, beforeAll, jest } from '@jest/globals';
import * as fs from 'fs';
import * as path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DOMAINS_DIR = path.join(__dirname, '..', '..', 'src', 'domains');

// Domains that should have DomainModule implementation
const DOMAINS_WITH_MODULE = [
  'auth',
  'chat',
  'feed',
  'notification',
  'profile',
  'search',
  'settings',
];

function getDomainDirs() {
  return fs.readdirSync(DOMAINS_DIR, { withFileTypes: true })
    .filter(dirent => dirent.isDirectory())
    .map(dirent => dirent.name);
}

describe('DomainModule Contract', () => {
  const allDomains = getDomainDirs();

  it('should have at least one domain', () => {
    expect(allDomains.length).toBeGreaterThan(0);
  });

  it('should have all expected domains', () => {
    for (const domain of DOMAINS_WITH_MODULE) {
      expect(allDomains).toContain(domain);
    }
  });

  for (const domain of DOMAINS_WITH_MODULE) {
    describe(`domain: ${domain}`, () => {
      let domainModule;
      let indexPath;

      // Create a mock registry with all required services
  function createMockRegistry() {
    const services = new Map();
    
    return {
      register: (name, service) => services.set(name, service),
      get: (name) => services.get(name),
      getAll: () => Object.fromEntries(services),
      has: (name) => services.has(name),
    };
  }

  beforeAll(async () => {
    indexPath = path.join(__dirname, '..', '..', 'src', 'domains', domain, 'index.js');
    
    // Verify index.js exists
    expect(fs.existsSync(indexPath)).toBe(true);
    
    // Create mock registry and dynamic import the domain module
    const mockRegistry = createMockRegistry();
    
    // Register core services that domains expect
    mockRegistry.register('store', {
      getSignedUser: () => ({ id: 'test-user', username: 'test' }),
    });
    mockRegistry.register('connectivity', {
      isOnline: () => true,
    });
    mockRegistry.register('stomp', {
      connect: jest.fn().mockResolvedValue(undefined),
      subscribe: jest.fn(),
      unsubscribe: jest.fn(),
    });
    
    // Dynamic import the domain module using the module name mapper
    const module = await import(`@/domains/${domain}`);
    domainModule = module.default;
    
    // Initialize the domain with mock registry
    if (domainModule.init) {
      domainModule.init(mockRegistry);
    }
    
    // Store mock registry for tests
    domainModule.__mockRegistry = mockRegistry;
  });

      it('should export a default DomainModule object', () => {
        expect(domainModule).toBeDefined();
        expect(typeof domainModule).toBe('object');
      });

      it('should have init(registry) function', () => {
        expect(typeof domainModule.init).toBe('function');
        expect(domainModule.init.length).toBeGreaterThanOrEqual(1);
      });

      it('should have mount(registry) async function', () => {
        expect(typeof domainModule.mount).toBe('function');
        // Just verify it's an async function (returns a promise when called)
        // Don't actually call it with complex mocks - structural test only
        expect(domainModule.mount.constructor.name).toBe('AsyncFunction');
      });

      it('should have unmount(registry) async function', () => {
        expect(typeof domainModule.unmount).toBe('function');
        expect(domainModule.unmount.constructor.name).toBe('AsyncFunction');
      });

      it('should have reset(registry) async function', () => {
        expect(typeof domainModule.reset).toBe('function');
        expect(domainModule.reset.constructor.name).toBe('AsyncFunction');
      });

      it('should have register<Domain>Services function as named export', async () => {
        const module = await import(`@/domains/${domain}`);
        const registerFnName = `register${domain.charAt(0).toUpperCase() + domain.slice(1)}Services`;
        expect(typeof module[registerFnName]).toBe('function');
      });

      it('should export use<Domain>Store hook as named export', async () => {
        const module = await import(`@/domains/${domain}`);
        const storeName = `use${domain.charAt(0).toUpperCase() + domain.slice(1)}Store`;
        // Settings domain has two stores
        if (domain === 'settings') {
          expect(typeof module.useSettingsStore).toBe('object');
          expect(typeof module.useThemeStore).toBe('object');
        } else {
          expect(typeof module[storeName]).toBe('object');
        }
      });
    });
  }
});