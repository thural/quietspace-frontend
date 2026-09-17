import js from '@eslint/js'
import globals from 'globals'
import boundaries from 'eslint-plugin-boundaries'
import lifecycleContracts from './eslint-rules/index.js'

export default [
  { ignores: ['dist', 'node_modules', 'public', 'coverage', 'src/modules/**/mock.js', '.dependency-cruiser.js', 'test/'] },
  js.configs.recommended,
  {
    plugins: {
      boundaries,
      lifecycle: lifecycleContracts,
    },
  },
  {
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'module',
      globals: {
        ...globals.browser,
        ...globals.node,
      },
      parserOptions: {
        ecmaFeatures: {},
      },
    },
    settings: {
      'boundaries/elements': [
        { type: 'L0_Core', pattern: 'src/core/**', capture: ['path'] },
        { type: 'L1_State', pattern: 'src/domains/*/stores/**', capture: ['path'] },
        { type: 'L2_Services', pattern: 'src/domains/*/services/**', capture: ['path'] },
        { type: 'L3_MVP', pattern: 'src/domains/*/components/**', capture: ['path'] },
        { type: 'L4_Platform', pattern: 'public/**', capture: ['path'] },
        { type: 'L5_App', pattern: 'src/bootstrap.js', capture: ['path'] },
        { type: 'Modules_Tier1', pattern: 'src/modules/utils/**', capture: ['path'] },
        { type: 'Modules_Tier2', pattern: 'src/modules/{network,websocket,cache,store,persistence,pwa}/**', capture: ['path'] },
        { type: 'Modules_Tier3', pattern: 'src/modules/{validation,router,notification,logging,auth,config,connectivity}/**', capture: ['path'] },
      ],
    },
    rules: {
      'no-unused-vars': ['error', { argsIgnorePattern: '^_' }],

      // Architectural boundaries: layer isolation via dependency policies
      'boundaries/dependencies': [
        'error',
        {
          default: 'disallow',
          policies: [
            { from: { element: { type: 'L0_Core' } }, disallow: [{ element: { types: ['L1_State', 'L2_Services', 'L3_MVP', 'L4_Platform', 'L5_App'] } }] },
            { from: { element: { type: 'L2_Services' } }, disallow: [{ element: { types: ['L3_MVP', 'L4_Platform', 'L5_App'] } }] },
            { from: { element: { type: 'L3_MVP' } }, disallow: [{ element: { types: ['L4_Platform', 'L5_App'] } }] },
            // Cross-domain isolation
            { from: { element: { type: 'L2_Services' } }, disallow: [{ element: { type: 'L2_Services' }, pathNot: 'same-domain' }] },
            { from: { element: { type: 'L3_MVP' } }, disallow: [{ element: { type: 'L3_MVP' }, pathNot: 'same-domain' }] },
            // Tier 1 Isolation: Utils cannot import Tier 2/3
            { from: { element: { type: 'Modules_Tier1' } }, disallow: [{ element: { types: ['Modules_Tier2', 'Modules_Tier3'] } }] },
            // L3_MVP can conditionally access Tier 3 Facades
            { from: { element: { type: 'L3_MVP' } }, allow: [{ element: { types: ['Modules_Tier3'] } }] },
          ],
        },
      ],
    },
  },
  {
    files: ['src/domains/*/components/**/*.js', 'src/pages/**/*.js'],
    rules: {
      // Module tier encapsulation: L3 Components must not import Tier 2 infrastructure
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: [
                '**/modules/websocket/**',
                '**/modules/network/**',
                '**/modules/cache/**',
                '**/modules/store/**',
              ],
              message: 'L3 Components must consume Tier 2 infrastructure modules exclusively via injected L2 Services (DI).',
            },
            {
              group: ['**/domains/*/services/**'],
              message: 'Presenters must consume operations via this.services.* (DI), never direct static imports.',
              allowTypeImports: false,
            },
          ],
        },
      ],
    },
  },
  {
    files: ['**/*Presenter.js', 'src/domains/*/services/**/*.js'],
    rules: {
      // DOM isolation for Presenters (L3b) and Services (L2)
      'no-restricted-globals': [
        'error',
        { name: 'document', message: 'Presenters and Services must not reference document directly' },
        { name: 'window', message: 'Presenters and Services must not reference window directly' },
      ],
      'no-restricted-syntax': [
        'error',
        {
          selector: 'CallExpression[callee.name="querySelector"]',
          message: 'Direct querySelector forbidden in Presenters/Services — use scoped view methods',
        },
        {
          selector: 'CallExpression[callee.name="getElementById"]',
          message: 'Direct getElementById forbidden in Presenters/Services',
        },
        {
          selector: 'MemberExpression[object.name="document"][property.name="body"]',
          message: 'document.body access forbidden in Presenters/Services',
        },
        {
          selector: 'ImportExpression',
          message: 'Dynamic imports (await import) are forbidden. L3 must use Factories, and L2 must use the bootstrap registry.',
        },
      ],
    },
  },
  {
    files: ['src/domains/*/services/**/*.js', 'src/domains/*/repository/**/*.js'],
    ignores: ['src/domains/*/services/repositories/**/*.js', 'src/domains/*/repository/**/*.js'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['**/modules/cache/**', '**/modules/persistence/**'],
              message: 'Pattern B Violation: Only L2 Repositories may import cache or persistence modules. Domain Services must delegate to Repositories.',
            },
          ],
        },
      ],
    },
  },
  {
    files: ['test/**/*.js'],
    languageOptions: {
      globals: {
        ...globals.jest,
        vi: 'readonly',
      },
    },
  },
]