import { describe, it, expect, jest, beforeEach } from '@jest/globals';

jest.unstable_mockModule('@/services/auth/AuthService', () => ({
  authService: {
    signup: jest.fn(),
  },
}));

jest.unstable_mockModule('@/modules/validation', () => ({
  ValidationService: {
    validateRequired: jest.fn(),
    validatePasswordStrength: jest.fn(),
  },
}));

const { authService } = await import('@/services/auth/AuthService');
const { ValidationService } = await import('@/modules/validation');
const { signupFormService } = await import('@/services/auth/SignupFormService.js');
const { DomainErrorCode } = await import('@error-module/domainErrorCode.js');

describe('SignupFormService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('submitSignup', () => {
    it('returns validation error if username is missing', async () => {
      ValidationService.validateRequired.mockReturnValue({ valid: false, errors: ['username is required'] });

      const result = await signupFormService.submitSignup({ username: '', email: 'test@test.com', password: 'pass', confirmPassword: 'pass' });

      expect(result.success).toBe(false);
      expect(result.error).toBe('username is required');
      expect(result.code).toBe('VALIDATION_FAILED');
    });

    it('returns validation error if email is missing', async () => {
      ValidationService.validateRequired
        .mockReturnValueOnce({ valid: true })
        .mockReturnValueOnce({ valid: false, errors: ['email is required'] });

      const result = await signupFormService.submitSignup({ username: 'test', email: '', password: 'pass', confirmPassword: 'pass' });

      expect(result.success).toBe(false);
      expect(result.error).toBe('email is required');
      expect(result.code).toBe('VALIDATION_FAILED');
    });

    it('returns validation error if password is missing', async () => {
      ValidationService.validateRequired
        .mockReturnValueOnce({ valid: true })
        .mockReturnValueOnce({ valid: true })
        .mockReturnValueOnce({ valid: false, errors: ['password is required'] });

      const result = await signupFormService.submitSignup({ username: 'test', email: 'test@test.com', password: '', confirmPassword: 'pass' });

      expect(result.success).toBe(false);
      expect(result.error).toBe('password is required');
      expect(result.code).toBe('VALIDATION_FAILED');
    });

    it('returns validation error if passwords do not match', async () => {
      ValidationService.validateRequired.mockReturnValue({ valid: true });
      ValidationService.validatePasswordStrength.mockReturnValue({ valid: true });

      const result = await signupFormService.submitSignup({ username: 'test', email: 'test@test.com', password: 'pass', confirmPassword: 'different' });

      expect(result.success).toBe(false);
      expect(result.error).toBe("Passwords don't match, please try again");
      expect(result.code).toBe('VALIDATION_FAILED');
    });

    it('calls authService.signup on valid input', async () => {
      ValidationService.validateRequired.mockReturnValue({ valid: true });
      ValidationService.validatePasswordStrength.mockReturnValue({ valid: true });
      authService.signup.mockResolvedValue({ success: true, data: { user: 'u1' } });

      const result = await signupFormService.submitSignup({ username: 'test', email: 'test@test.com', password: 'pass', confirmPassword: 'pass' });

      expect(authService.signup).toHaveBeenCalledWith({ username: 'test', email: 'test@test.com', password: 'pass', confirmPassword: 'pass' });
      expect(result).toEqual({ success: true, data: { user: 'u1' } });
    });

    it('returns error result from authService on failure', async () => {
      ValidationService.validateRequired.mockReturnValue({ valid: true });
      ValidationService.validatePasswordStrength.mockReturnValue({ valid: true });
      authService.signup.mockResolvedValue({ success: false, error: 'user exists', code: 'VALIDATION_FAILED' });

      const result = await signupFormService.submitSignup({ username: 'test', email: 'test@test.com', password: 'pass', confirmPassword: 'pass' });

      expect(result).toEqual({ success: false, error: 'user exists', code: 'VALIDATION_FAILED' });
    });
  });

  describe('destroy', () => {
    it('does not throw', () => {
      expect(() => signupFormService.destroy()).not.toThrow();
    });
  });
});