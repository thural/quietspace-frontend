import { describe, it, expect, beforeEach } from '@jest/globals';
import { AccessControlService } from '@/modules/access/AccessControlService.js';

describe('AccessControlService', () => {
  let accessControl;

  beforeEach(() => {
    accessControl = new AccessControlService();
  });

  describe('setClaims', () => {
    it('should set userId, roles, and permissions', () => {
      accessControl.setClaims({
        userId: 'user123',
        roles: ['user', 'admin'],
        permissions: ['chat:send', 'chat:delete'],
      });

      expect(accessControl.hasRole('user')).toBe(true);
      expect(accessControl.hasRole('admin')).toBe(true);
      expect(accessControl.hasPermission('chat:send')).toBe(true);
      expect(accessControl.hasPermission('chat:delete')).toBe(true);
    });

    it('should handle empty roles and permissions', () => {
      accessControl.setClaims({ userId: 'user123' });

      expect(accessControl.hasRole('user')).toBe(false);
      expect(accessControl.hasPermission('chat:send')).toBe(false);
    });
  });

  describe('clearClaims', () => {
    it('should clear all claims', () => {
      accessControl.setClaims({
        userId: 'user123',
        roles: ['user'],
        permissions: ['chat:send'],
      });

      accessControl.clearClaims();

      expect(accessControl.hasRole('user')).toBe(false);
      expect(accessControl.hasPermission('chat:send')).toBe(false);
    });
  });

  describe('hasRole', () => {
    it('should return true if role exists', () => {
      accessControl.setClaims({ userId: 'user123', roles: ['admin'] });
      expect(accessControl.hasRole('admin')).toBe(true);
    });

    it('should return false if role does not exist', () => {
      accessControl.setClaims({ userId: 'user123', roles: ['user'] });
      expect(accessControl.hasRole('admin')).toBe(false);
    });
  });

  describe('hasPermission', () => {
    it('should return true if permission exists', () => {
      accessControl.setClaims({
        userId: 'user123',
        permissions: ['chat:send', 'chat:delete'],
      });
      expect(accessControl.hasPermission('chat:send')).toBe(true);
    });

    it('should return false if permission does not exist', () => {
      accessControl.setClaims({ userId: 'user123', permissions: ['chat:send'] });
      expect(accessControl.hasPermission('chat:delete')).toBe(false);
    });
  });

  describe('can', () => {
    it('should return true if user has permission', () => {
      accessControl.setClaims({
        userId: 'user123',
        permissions: ['chat:delete'],
      });

      expect(accessControl.can('chat:delete')).toBe(true);
    });

    it('should return true if user has admin role', () => {
      accessControl.setClaims({
        userId: 'user123',
        roles: ['admin'],
      });

      expect(accessControl.can('chat:delete')).toBe(true);
    });

    it('should return false if user lacks permission and admin role', () => {
      accessControl.setClaims({
        userId: 'user123',
        roles: ['user'],
        permissions: ['chat:send'],
      });

      expect(accessControl.can('chat:delete')).toBe(false);
    });

    it('should check resource ownership', () => {
      accessControl.setClaims({
        userId: 'user123',
        permissions: ['chat:delete'],
      });

      expect(accessControl.can('chat:delete', { ownerId: 'user123' })).toBe(true);
      expect(accessControl.can('chat:delete', { ownerId: 'otherUser' })).toBe(false);
    });

    it('should return true if no resource provided and user has permission', () => {
      accessControl.setClaims({
        userId: 'user123',
        permissions: ['chat:delete'],
      });

      expect(accessControl.can('chat:delete')).toBe(true);
    });

    it('should return false if no resource provided and user lacks permission', () => {
      accessControl.setClaims({
        userId: 'user123',
        permissions: ['chat:send'],
      });

      expect(accessControl.can('chat:delete')).toBe(false);
    });
  });

  describe('clearClaims', () => {
    it('should clear all claims', () => {
      accessControl.setClaims({
        userId: 'user123',
        roles: ['admin'],
        permissions: ['chat:delete'],
      });

      accessControl.clearClaims();

      expect(accessControl.hasRole('admin')).toBe(false);
      expect(accessControl.hasPermission('chat:delete')).toBe(false);
    });
  });
});