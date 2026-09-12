import { describe, it, expect, jest, beforeEach } from '@jest/globals';

jest.unstable_mockModule('@/services/auth/AuthService', () => ({
  authService: {
    signout: jest.fn(),
    stopTokenAutoRefresh: jest.fn(),
  },
}));

jest.unstable_mockModule('@/modules/cache', () => ({
  clearQueryCache: jest.fn(),
}));

const { authService } = await import('@/services/auth/AuthService');
const { clearQueryCache } = await import('@/modules/cache');
const { signoutService } = await import('@/services/auth/SignoutService.js');
const { DomainErrorCode } = await import('@error-module/domainErrorCode.js');

describe('SignoutService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('execute', () => {
    it('stops token auto refresh, signs out, clears cache on success', async () => {
      authService.signout.mockResolvedValue({ success: true });

      const result = await signoutService.execute();

      expect(authService.stopTokenAutoRefresh).toHaveBeenCalled();
      expect(authService.signout).toHaveBeenCalled();
      expect(clearQueryCache).toHaveBeenCalled();
      expect(result).toEqual({ success: true });
    });

    it('returns error result if signout fails', async () => {
      authService.signout.mockResolvedValue({ success: false, error: 'failed', code: 'SERVER_ERROR' });

      const result = await signoutService.execute();

      expect(clearQueryCache).not.toHaveBeenCalled();
      expect(result).toEqual({ success: false, error: 'failed', code: 'SERVER_ERROR' });
    });

    it('returns error result on exception', async () => {
      authService.signout.mockRejectedValue(new Error('network'));

      const result = await signoutService.execute();

      expect(clearQueryCache).not.toHaveBeenCalled();
      expect(result.success).toBe(false);
      expect(result.code).toBe('SERVER_ERROR');
    });
  });

  describe('destroy', () => {
    it('does not throw', () => {
      expect(() => signoutService.destroy()).not.toThrow();
    });
  });
});