import { describe, it, expect, jest, beforeEach, afterEach } from '@jest/globals';

jest.unstable_mockModule('@/services/auth/AuthService', () => ({
  authService: {
    activate: jest.fn(),
  },
}));

jest.unstable_mockModule('@/api/requests/authRequests', () => ({
  fetchResendCode: jest.fn(),
}));

jest.unstable_mockModule('@/modules/validation', () => ({
  ValidationService: {
    validateRequired: jest.fn(),
  },
}));

const { authService } = await import('@/services/auth/AuthService');
const { fetchResendCode } = await import('@/api/requests/authRequests');
const { ValidationService } = await import('@/modules/validation');
const { activationFormService } = await import('@/services/auth/ActivationFormService.js');
const { DomainErrorCode } = await import('@error-module/domainErrorCode.js');

describe('ActivationFormService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('submitActivation', () => {
    it('returns validation error if activation code is missing', async () => {
      ValidationService.validateRequired.mockReturnValue({ valid: false, errors: ['activationCode is required'] });

      const result = await activationFormService.submitActivation('');

      expect(result.success).toBe(false);
      expect(result.error).toBe('activationCode is required');
      expect(result.code).toBe('VALIDATION_FAILED');
    });

    it('calls authService.activate on valid input', async () => {
      ValidationService.validateRequired.mockReturnValue({ valid: true });
      authService.activate.mockResolvedValue({ success: true, data: { activated: true } });

      const result = await activationFormService.submitActivation('code123');

      expect(authService.activate).toHaveBeenCalledWith('code123');
      expect(result).toEqual({ success: true, data: { activated: true } });
    });

    it('returns error result from authService on failure', async () => {
      ValidationService.validateRequired.mockReturnValue({ valid: true });
      authService.activate.mockResolvedValue({ success: false, error: 'invalid code', code: 'VALIDATION_FAILED' });

      const result = await activationFormService.submitActivation('code123');

      expect(result).toEqual({ success: false, error: 'invalid code', code: 'VALIDATION_FAILED' });
    });
  });

  describe('resendCode', () => {
    it('calls fetchResendCode and resets timer', async () => {
      fetchResendCode.mockResolvedValue({});
      const originalStartTimer = activationFormService.startTimer;
      activationFormService.startTimer = jest.fn();

      const result = await activationFormService.resendCode('test@test.com');

      expect(fetchResendCode).toHaveBeenCalledWith('test@test.com');
      expect(activationFormService.startTimer).toHaveBeenCalled();
      expect(result).toEqual({ success: true });
      activationFormService.startTimer = originalStartTimer;
    });

    it('returns error on network failure', async () => {
      fetchResendCode.mockRejectedValue(new Error('network'));

      const result = await activationFormService.resendCode('test@test.com');

      expect(result.success).toBe(false);
      expect(result.code).toBe('NETWORK_ERROR');
    });
  });

  describe('tokenTimer', () => {
    it('provides timeLeft and resetTimer', () => {
      const timer = activationFormService.tokenTimer;

      expect(timer).toHaveProperty('timeLeft');
      expect(timer).toHaveProperty('resetTimer');
      expect(typeof timer.resetTimer).toBe('function');
    });
  });

  describe('destroy', () => {
    it('clears timer interval', () => {
      const originalSetInterval = global.setInterval;
      const originalClearInterval = global.clearInterval;
      const mockClearInterval = jest.fn((id) => originalClearInterval(id));
      const mockSetInterval = jest.fn((fn, ms) => originalSetInterval(fn, ms));

      global.setInterval = mockSetInterval;
      global.clearInterval = mockClearInterval;

      activationFormService.startTimer();
      const timerId = activationFormService.tokenTimer.timeLeft;

      activationFormService.destroy();

      expect(mockSetInterval).toHaveBeenCalled();
      expect(mockClearInterval).toHaveBeenCalled();

      global.setInterval = originalSetInterval;
      global.clearInterval = originalClearInterval;
    });
  });
});
