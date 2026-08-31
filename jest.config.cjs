/** @type {import('jest').Config} */
module.exports = {
  testEnvironment: 'jsdom',
  testRegex: 'test/.*\\.test\\.js$',
  moduleFileExtensions: ['js', 'json'],
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
    '^@components/(.*)$': '<rootDir>/src/components/$1',
    '^@shared/(.*)$': '<rootDir>/src/components/shared/$1',
    '^@utils/(.*)$': '<rootDir>/src/utils/$1',
    '^@hooks/(.*)$': '<rootDir>/src/services/hook/$1',
    '\\.css$': 'identity-obj-proxy',
  },
};
