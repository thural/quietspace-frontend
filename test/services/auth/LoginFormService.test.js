import { describe, it, expect, jest, beforeEach } from '@jest/globals';

jest.unstable_mockModule('@/services/auth/AuthService', () => ({
  authService: {
    authenticate: jest.fn(),
  },
}));

jest.unstable_mockModule('@/modules/validation', () => ({
  ValidationService: {
    validateRequired: jest.fn(),
  },
}));

const { authService } = await import('@/services/auth/AuthService');
const { ValidationService } = await import('@/modules/validation');
const { loginFormService } = await import('@/services/auth/LoginFormService.js');
const { DomainErrorCode } = await import('@error-module/domainErrorCode.js');

describe('LoginFormService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('submitLogin', () => {
    it('returns validation error if email is missing', async () => {
      ValidationService.validateRequired.mockReturnValue({ valid: false, errors: ['email is required'] });

      const result = await loginFormService.submitLogin({ email: '', password: 'pass' });

      expect(result.success).toBe(false);
      expect(result.error).toBe('email is required');
      expect(result.code).toBe('VALIDATION_FAILED');
    });

    it('returns validation error if password is missing', async () => {
      ValidationService.validateRequired
        .mockReturnValueOnce({ valid: true })
        .mockReturnValueOnce({ valid: false, errors: ['password is required'] });

      const result = await loginFormService.submitLogin({ email: 'test@test.com', password: '' });

      expect(result.success).toBe(false);
      expect(result.error).toBe('password is required');
      expect(result.code).toBe('VALIDATION_FAILED');
    });

    it('calls authService.authenticate on valid input', async () => {
      ValidationService.validateRequired.mockReturnValue({ valid: true });
      authService.authenticate.mockResolvedValue({ success: true, data: { user: 'u1' } });

      const result = await loginFormService.submitLogin({ email: 'test@test.com', password: 'pass' });

      expect(authService.authenticate).toHaveBeenCalledWith({ email: 'test@test.com', password: 'pass' });
      expect(result).toEqual({ success: true, data: { user: 'u1' } });
    });

    it('returns error result from authService on failure', async () => {
      ValidationService.validateRequired.mockReturnValue({ valid: true });
      authService.authenticate.mockResolvedValue({ success: false, error: 'invalid', code: 'VALIDATION_FAILED' });

      const result = await loginFormService.submitLogin({ email: 'test@test.com', password: 'pass' });

      expect(result).toEqual({ success: false, error: 'invalid', code: 'VALIDATION_FAILED' });
    });

    it('returns server error on exception', async () => {
      ValidationService.validateRequired.mockReturnValue({ valid: true });
      authService.authenticate.mockRejectedValue(new Error('network'));

      const result = await loginFormService.submitLogin({ email: 'test@test.com', password: 'pass' });

      expect(result.success).toBe(false);
      expect(result.code).toBe('SERVER_ERROR');
    });
  });

  describe('destroy', () => {
    it('does not throw', () => {
      expect(() => loginFormService.destroy()).not.toThrow();
    });
  });
});