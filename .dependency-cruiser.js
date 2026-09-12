/**
 * Dependency Cruiser — Architecture Graph Validation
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
      from: { path: 'src/services' },
      to: { path: ['src/components', 'src/pages'] },
    },
    {
      name: 'no-import-L3-to-Tier2',
      severity: 'error',
      from: { path: 'src/components' },
      to: { path: ['src/modules/websocket', 'src/modules/network', 'src/modules/cache', 'src/modules/store'] },
    },
    {
      name: 'pattern-b-repositories-only',
      severity: 'error',
      from: { path: 'src/services', pathNot: 'src/services/repositories' },
      to: { path: ['src/modules/cache', 'src/modules/persistence'] },
    },
  ],
  options: {},
};
