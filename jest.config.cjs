// jest.config.cjs
module.exports = {

    preset: 'ts-jest',
    testEnvironment: 'jsdom',
    roots: ['<rootDir>/src', '<rootDir>/test'],  // Include the test directory

    // Use ESM for module resolution
    extensionsToTreatAsEsm: ['.ts', '.tsx'],

    // Module name mapping for path aliases
    moduleNameMapper: {
        // Mock apiPath BEFORE the generic @/ rule to avoid import.meta.env issues
        '^.*[/]apiPath$': '<rootDir>/test/__mocks__/constants/apiPath.ts',
        // Strip .js extension from @/ imports to resolve .ts/.tsx files
        '^@/(.*)\\.js$': '<rootDir>/src/$1',
        '^@/(.*)$': '<rootDir>/src/$1',
        // Handle CSS and other asset imports
        '\\.(css|less|scss|sass)$': 'identity-obj-proxy',
        // Strip .js extension from relative imports to resolve .ts/.tsx files
        '^(\\.{1,2}/.*)\\.js$': '$1',
    },

    // Transform configurations
    transform: {
        '^.+\\.tsx?$': ['ts-jest', {
            diagnostics: false,
        }],
    },

    // Test file patterns
    testRegex: '(/__tests__/.*|(\\.|/)(test|spec))\\.tsx?$',

    // File extensions to use
    moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json', 'node'],

    // Coverage configuration
    collectCoverage: true,
    coverageDirectory: 'coverage',
    coverageReporters: ['text', 'lcov'],

    // Setup files
    setupFilesAfterEnv: ['<rootDir>/jest.setup.js'], // Correct path to setup file

    // Ignore specific paths
    testPathIgnorePatterns: ['/node_modules/', '/dist/', '/build/'],

    // Clear mocks between tests
    clearMocks: true,

    // Verbose output
    verbose: true
};