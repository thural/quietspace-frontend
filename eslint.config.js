import js from '@eslint/js'
import globals from 'globals'
import boundaries from 'eslint-plugin-boundaries'
import lifecycleContracts from './eslint-rules/index.js'

export default [
  { ignores: ['dist', 'node_modules', 'public', 'coverage', 'src/modules/**/mock.js', '.dependency-cruiser.js'] },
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
        { type: 'L0_Core', pattern: 'src/core/*', capture: ['path'] },
        { type: 'L1_State', pattern: 'src/services/store/*', capture: ['path'] },
        { type: 'L2_Services', pattern: 'src/services/*', capture: ['path'] },
        { type: 'L3_MVP', pattern: 'src/components/*', capture: ['path'] },
        { type: 'L4_Platform', pattern: 'public/*', capture: ['path'] },
        { type: 'L5_App', pattern: 'src/bootstrap.js', capture: ['path'] },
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
          ],
        },
      ],

      // Module tier encapsulation: L3 Components must not import Tier 2 infrastructure
      'no-restricted-imports': [
        'error',
        {
          paths: [
            { name: 'src/modules/websocket', message: 'L3 must consume websocket via L2 Services (DI)' },
            { name: 'src/modules/network/client', message: 'L3 must consume network via L2 Services (DI)' },
            { name: 'src/modules/cache', message: 'L3 must consume cache via L2 Services (DI)' },
            { name: 'src/modules/store', message: 'L3 must consume store via L2 Services (DI)' },
          ],
          patterns: [
            { group: ['src/services/**'], message: 'Presenters must use this.services.* (DI), never direct imports', allowTypeImports: false },
          ],
        },
      ],

      // DOM isolation for Presenters (L3b) and Services (L2)
      'no-restricted-globals': [
        'error',
        {
          name: 'document',
          message: 'DOM reference forbidden in Presenters and Services (use this.services / L1 Stores)',
        },
        {
          name: 'window',
          message: 'window reference forbidden in Presenters and Services',
        },
      ],

      // Custom lifecycle contracts: LSP contracts for Presenters (destroy/setState super calls)
      'lifecycle/contracts': 'error',

      // Prevent direct DOM selectors in service and presenter files
      'no-restricted-syntax': [
        'error',
        {
          selector: 'CallExpression[callee.name="querySelector"]',
          message: 'Direct querySelector forbidden — use scoped this.$() or EventBus',
        },
        {
          selector: 'CallExpression[callee.name="getElementById"]',
          message: 'Direct getElementById forbidden — use scoped this.$()',
        },
        {
          selector: 'MemberExpression[object.name="document"][property.name="body"]',
          message: 'document.body access forbidden',
        },
      ],
    },
  },
  {
    files: ['**/*Presenter.js', 'src/services/**/*.js'],
    rules: {
      'no-restricted-globals': [
        'error',
        { name: 'document', message: 'Presenters and Services must not reference document directly' },
        { name: 'window', message: 'Presenters and Services must not reference window directly' },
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
