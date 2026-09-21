/**
 * @jest-environment jsdom
 */
import { describe, it, expect, jest, beforeEach } from '@jest/globals';

// Mock modules at top level BEFORE imports
jest.unstable_mockModule('@/core/ServiceRegistry', () => ({
  ServiceRegistry: {
    get: jest.fn(),
    getAll: jest.fn(),
    register: jest.fn(),
  },
}));

jest.unstable_mockModule('@/core/EventBus', () => ({
  emit: jest.fn(),
  EVENT: {
    USER_LOGOUT: 'app:user:logout',
    AUTH_ERROR: 'app:auth:error',
  },
}));

jest.unstable_mockModule('@/modules/access/AccessControlService', () => ({
  accessControlService: {
    setClaims: jest.fn(),
    clearClaims: jest.fn(),
    hasRole: jest.fn(),
    hasPermission: jest.fn(),
    can: jest.fn(),
  },
  AccessControlService: jest.fn(),
}));

// Import after mocks are set up
const { ServiceRegistry } = await import('@/core/ServiceRegistry');
const { accessControlService } = await import('@/modules/access/AccessControlService');
const { requiresAuth, requiresEmailVerification, createAuthGuard } = await import('@/modules/router/guards');

describe('Route Guards (Integration)', () => {
  let mockRegistry;
  let mockAccessControl;
  let mockStore;

  beforeEach(() => {
    jest.clearAllMocks();
    jest.restoreAllMocks();

    mockAccessControl = {
      hasRole: jest.fn(() => false),
      hasPermission: jest.fn(() => false),
      can: jest.fn(() => true),
      setClaims: jest.fn(),
      clearClaims: jest.fn(),
    };

    mockStore = {
      getSignedUser: jest.fn(() => null),
    };

    mockRegistry = {
      get: jest.fn((key) => {
        if (key === 'accessControl') return mockAccessControl;
        if (key === 'store') return mockStore;
        return null;
      }),
      getAll: jest.fn(() => ({
        accessControl: mockAccessControl,
        store: mockStore,
      })),
      register: jest.fn(),
    };

    ServiceRegistry.get.mockImplementation((key) => {
      if (key === 'accessControl') return mockAccessControl;
      if (key === 'store') return mockStore;
      return null;
    });
    ServiceRegistry.getAll.mockReturnValue({
      accessControl: mockAccessControl,
      store: mockStore,
    });
    ServiceRegistry.register.mockImplementation(() => {});

    accessControlService.hasRole.mockReturnValue(false);
    accessControlService.hasPermission.mockReturnValue(false);
    accessControlService.can.mockReturnValue(true);
  });

  describe('requiresAuth', () => {
    it('returns false for public paths', () => {
      expect(requiresAuth('/signin')).toBe(false);
      expect(requiresAuth('/signup')).toBe(false);
      expect(requiresAuth('/activate')).toBe(false);
      expect(requiresAuth('/')).toBe(false);
    });

    it('returns true for protected paths', () => {
      expect(requiresAuth('/feed')).toBe(true);
      expect(requiresAuth('/chat')).toBe(true);
      expect(requiresAuth('/profile')).toBe(true);
      expect(requiresAuth('/settings')).toBe(true);
      expect(requiresAuth('/notifications')).toBe(true);
    });
  });

  describe('requiresEmailVerification', () => {
    it('returns false for exempt paths', () => {
      expect(requiresEmailVerification('/signin')).toBe(false);
      expect(requiresEmailVerification('/signup')).toBe(false);
      expect(requiresEmailVerification('/activate')).toBe(false);
      expect(requiresEmailVerification('/forgot-password')).toBe(false);
      expect(requiresEmailVerification('/reset-password')).toBe(false);
      expect(requiresEmailVerification('/')).toBe(false);
    });

    it('returns true for paths requiring email verification', () => {
      expect(requiresEmailVerification('/feed')).toBe(true);
      expect(requiresEmailVerification('/chat')).toBe(true);
      expect(requiresEmailVerification('/profile')).toBe(true);
      expect(requiresEmailVerification('/settings')).toBe(true);
    });
  });

  describe('createAuthGuard', () => {
    it('redirects to /signin when user is not authenticated', async () => {
      mockAccessControl.hasRole.mockReturnValue(false);
      
      const guard = createAuthGuard(mockRegistry);
      const ctx = { pathname: '/feed', redirect: jest.fn() };
      const next = jest.fn();
      
      await guard(ctx, next);
      
      expect(ctx.redirect).toHaveBeenCalledWith('/signin');
      expect(next).not.toHaveBeenCalled();
    });

    it('allows access when user has user role', async () => {
      mockAccessControl.hasRole.mockReturnValue(true);
      
      const guard = createAuthGuard(mockRegistry);
      const ctx = { pathname: '/feed', redirect: jest.fn() };
      const next = jest.fn();
      
      await guard(ctx, next);
      
      expect(ctx.redirect).not.toHaveBeenCalled();
      expect(next).toHaveBeenCalled();
    });

    it('redirects to /activate when email is not verified', async () => {
      mockAccessControl.hasRole.mockReturnValue(true);
      mockStore.getSignedUser.mockReturnValue({ 
        emailVerified: false,
        userId: 'user-123' 
      });
      
      const guard = createAuthGuard(mockRegistry);
      const ctx = { pathname: '/feed', redirect: jest.fn() };
      const next = jest.fn();
      
      await guard(ctx, next);
      
      expect(ctx.redirect).toHaveBeenCalledWith('/activate');
      expect(next).not.toHaveBeenCalled();
    });

    it('allows access when email is verified', async () => {
      mockAccessControl.hasRole.mockReturnValue(true);
      mockStore.getSignedUser.mockReturnValue({ 
        emailVerified: true,
        userId: 'user-123' 
      });
      
      const guard = createAuthGuard(mockRegistry);
      const ctx = { pathname: '/feed', redirect: jest.fn() };
      const next = jest.fn();
      
      await guard(ctx, next);
      
      expect(ctx.redirect).not.toHaveBeenCalled();
      expect(next).toHaveBeenCalled();
    });

    it('allows access to exempt paths even without email verification', async () => {
      mockAccessControl.hasRole.mockReturnValue(true);
      mockStore.getSignedUser.mockReturnValue({ 
        emailVerified: false,
        userId: 'user-123' 
      });
      
      const guard = createAuthGuard(mockRegistry);
      const ctx = { pathname: '/forgot-password', redirect: jest.fn() };
      const next = jest.fn();
      
      await guard(ctx, next);
      
      expect(ctx.redirect).not.toHaveBeenCalled();
      expect(next).toHaveBeenCalled();
    });

    it('allows access to reset password path even without email verification', async () => {
      mockAccessControl.hasRole.mockReturnValue(true);
      mockStore.getSignedUser.mockReturnValue({ 
        emailVerified: false,
        userId: 'user-123' 
      });
      
      const guard = createAuthGuard(mockRegistry);
      const ctx = { pathname: '/reset-password', redirect: jest.fn() };
      const next = jest.fn();
      
      await guard(ctx, next);
      
      expect(ctx.redirect).not.toHaveBeenCalled();
      expect(next).toHaveBeenCalled();
    });

    it('handles missing store gracefully', async () => {
      mockAccessControl.hasRole.mockReturnValue(true);
      const registryWithoutStore = {
        get: jest.fn((key) => {
          if (key === 'accessControl') return mockAccessControl;
          return null;
        }),
      };
      
      const guard = createAuthGuard(registryWithoutStore);
      const ctx = { pathname: '/feed', redirect: jest.fn() };
      const next = jest.fn();
      
      await guard(ctx, next);
      
      expect(next).toHaveBeenCalled();
    });

    it('handles missing user gracefully', async () => {
      mockAccessControl.hasRole.mockReturnValue(true);
      mockStore.getSignedUser.mockReturnValue(null);
      
      const guard = createAuthGuard(mockRegistry);
      const ctx = { pathname: '/feed', redirect: jest.fn() };
      const next = jest.fn();
      
      await guard(ctx, next);
      
      expect(next).toHaveBeenCalled();
    });
  });
});