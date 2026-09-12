/**
 * Dependency Cruiser — Architecture Graph Validation (Domain-Driven)
 */
export default {
  forbidden: [
    {
      name: 'no-import-L0-to-upper',
      severity: 'error',
      from: { path: 'src/core' },
      to: { pathNot: ['src/core', 'node_modules'] },
    },
    {
      name: 'no-import-L2-to-L3',
      severity: 'error',
      from: { path: '^src/domains/([^/]+)/services' },
      to: { path: ['^src/domains/([^/]+)/components', '^src/pages'] },
    },
    {
      name: 'no-import-L3-to-Tier2',
      severity: 'error',
      from: { path: '^src/domains/([^/]+)/components' },
      to: { path: ['^src/modules/(websocket|network|cache|store)'] },
    },
    {
      name: 'pattern-b-repositories-only',
      severity: 'error',
      from: { path: '^src/domains/([^/]+)/services', pathNot: 'repositories' },
      to: { path: ['^src/modules/cache', '^src/modules/persistence'] },
    },
    // NEW: Strict Vertical Isolation
    {
      name: 'no-cross-domain-imports',
      severity: 'error',
      from: { path: '^src/domains/([^/]+)/' },
      // $1 references the captured domain name from the 'from' path
      to: { path: '^src/domains/([^/]+)/', pathNot: '^src/domains/$1/' },
    },
  ],
  options: {},
};