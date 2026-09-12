/** @type {import('jest').Config} */
module.exports = {
  testEnvironment: 'jsdom',
  testRegex: 'test/.*\\.test\\.js$',
  moduleFileExtensions: ['js', 'json'],
  moduleNameMapper: {
    // Specific domain service paths (must come before generic patterns)
    '^@/services/auth/(.*)$': '<rootDir>/src/domains/auth/services/$1',
    '^@/services/chat/(.*)$': '<rootDir>/src/domains/chat/services/$1',
    '^@/services/feed/(.*)$': '<rootDir>/src/domains/feed/services/$1',
    '^@/services/post/(.*)$': '<rootDir>/src/domains/feed/services/$1',
    '^@/services/chat/(.*)$': '<rootDir>/src/domains/chat/services/$1',
    '^@/services/profile/(.*)$': '<rootDir>/src/domains/profile/services/$1',
    '^@/services/search/(.*)$': '<rootDir>/src/domains/search/services/$1',
    '^@/services/notification/(.*)$': '<rootDir>/src/domains/notification/services/$1',
    '^@/services/user/(.*)$': '<rootDir>/src/domains/profile/services/$1',
    '^@/services/reaction/(.*)$': '<rootDir>/src/domains/feed/services/$1',
    '^@/services/repost/(.*)$': '<rootDir>/src/domains/feed/services/$1',
    '^@/services/comment/(.*)$': '<rootDir>/src/domains/feed/services/$1',
    '^@/services/poll/(.*)$': '<rootDir>/src/domains/feed/services/$1',
    '^@/services/repost/(.*)$': '<rootDir>/src/domains/feed/services/$1',
    '^@/services/reaction/(.*)$': '<rootDir>/src/domains/feed/services/$1',
    '^@/services/notification/(.*)$': '<rootDir>/src/domains/notification/services/$1',
    '^@/services/socket/(.*)$': '<rootDir>/src/domains/chat/services/$1',
    '^@/services/(.*)$': '<rootDir>/src/services/$1',
    
    // Domain paths
    '^@/domains/(.*)/services/(.*)$': '<rootDir>/src/domains/$1/services/$2',
    '^@/domains/(.*)/components/(.*)$': '<rootDir>/src/domains/$1/components/$2',
    '^@/domains/(.*)/stores/(.*)$': '<rootDir>/src/domains/$1/stores/$2',
    '^@/domains/(.*)$': '<rootDir>/src/domains/$1',
    
    // Component paths (old structure -> new domain structure)
    '^@/components/auth/(.*)$': '<rootDir>/src/domains/auth/components/$1',
    '^@/components/chat/(.*)$': '<rootDir>/src/domains/chat/components/$1',
    '^@/components/feed/(.*)$': '<rootDir>/src/domains/feed/components/$1',
    '^@/components/notification/(.*)$': '<rootDir>/src/domains/notification/components/$1',
    '^@/components/profile/(.*)$': '<rootDir>/src/domains/profile/components/$1',
    '^@/components/search/(.*)$': '<rootDir>/src/domains/search/components/$1',
    '^@/components/navbar/(.*)$': '<rootDir>/src/domains/navigation/components/$1',
    '^@components/(.*)$': '<rootDir>/src/components/$1',
    '^@shared/(.*)$': '<rootDir>/src/domains/shared/components/$1',
    
    // Legacy paths
    '^@/(.*)$': '<rootDir>/src/$1',
    '^@components/(.*)$': '<rootDir>/src/components/$1',
    '^@shared/(.*)$': '<rootDir>/src/domains/shared/components/$1',
    '^@utils/(.*)$': '<rootDir>/src/utils/$1',
    '^@hooks/(.*)$': '<rootDir>/src/services/hook/$1',
    '\\.css$': 'identity-obj-proxy',
  },
};