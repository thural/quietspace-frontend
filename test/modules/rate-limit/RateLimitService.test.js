import { describe, it, expect, beforeEach } from '@jest/globals';
import { RateLimitService } from '@/modules/rate-limit/RateLimitService.js';

describe('RateLimitService', () => {
  let rateLimit;

  beforeEach(() => {
    rateLimit = new RateLimitService({ maxAttempts: 5, lockoutDuration: 15 * 60 * 1000, windowMs: 15 * 60 * 1000 });
  });

  describe('recordFailure', () => {
    it('should track failed attempts', () => {
      const result = rateLimit.recordFailure('192.168.1.1', 'login');
      expect(result.attempts).toBe(1);
      expect(result.maxAttempts).toBe(5);
      expect(result.isLocked).toBe(false);
      expect(result.remainingAttempts).toBe(4);
    });

    it('should lock out after max attempts', () => {
      for (let i = 0; i < 5; i++) {
        rateLimit.recordFailure('192.168.1.2', 'login');
      }
      const result = rateLimit.recordFailure('192.168.1.2', 'login');
      expect(result.isLocked).toBe(true);
      expect(result.remainingAttempts).toBe(0);
    });

    it('should track separate limits per action', () => {
      rateLimit.recordFailure('192.168.1.2', 'login');
      rateLimit.recordFailure('192.168.1.2', 'login');
      const loginResult = rateLimit.getStatus('192.168.1.2', 'login');
      expect(loginResult.attempts).toBe(2);

      rateLimit.recordFailure('192.168.1.2', 'register');
      const registerResult = rateLimit.getStatus('192.168.1.2', 'register');
      expect(registerResult.attempts).toBe(1);
    });
  });

  describe('recordSuccess', () => {
    it('should clear failure count on success', () => {
      rateLimit.recordFailure('192.168.1.3', 'login');
      rateLimit.recordFailure('192.168.1.3', 'login');
      rateLimit.recordSuccess('192.168.1.3', 'login');
      const status = rateLimit.getStatus('192.168.1.3', 'login');
      expect(status.attempts).toBe(0);
    });
  });

  describe('checkLockout', () => {
    it('should return locked status when locked out', () => {
      for (let i = 0; i < 5; i++) {
        rateLimit.recordFailure('192.168.1.4', 'login');
      }
      const lockout = rateLimit.checkLockout('192.168.1.4', 'login');
      expect(lockout.isLocked).toBe(true);
      expect(lockout.lockoutUntil).toBeDefined();
    });

    it('should return not locked when under limit', () => {
      const lockout = rateLimit.checkLockout('192.168.1.4', 'login');
      expect(lockout.isLocked).toBe(false);
    });
  });

  describe('getStatus', () => {
    it('should return current status', () => {
      rateLimit.recordFailure('192.168.1.6', 'login');
      rateLimit.recordFailure('192.168.1.6', 'login');
      const status = rateLimit.getStatus('192.168.1.6', 'login');
      expect(status.attempts).toBe(2);
      expect(status.maxAttempts).toBe(5);
      expect(status.isLocked).toBe(false);
      expect(status.remainingAttempts).toBe(3);
    });
  });

  describe('clearLockout', () => {
    it('should clear lockout and attempts', () => {
      for (let i = 0; i < 5; i++) {
        rateLimit.recordFailure('192.168.1.7', 'login');
      }
      expect(rateLimit.checkLockout('192.168.1.7', 'login').isLocked).toBe(true);
      
      rateLimit.clearLockout('192.168.1.7', 'login');
      const lockout = rateLimit.checkLockout('192.168.1.7', 'login');
      expect(lockout.isLocked).toBe(false);
    });
  });

  describe('reset', () => {
    it('should clear all data', () => {
      rateLimit.recordFailure('192.168.1.8', 'login');
      rateLimit.reset();
      const status = rateLimit.getStatus('192.168.1.8', 'login');
      expect(status.attempts).toBe(0);
    });
  });
});