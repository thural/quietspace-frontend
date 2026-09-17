import { describe, it, expect, jest, beforeEach } from '@jest/globals';

jest.unstable_mockModule('@/api/requests/userRequests', () => ({
  fetchSaveSettings: jest.fn(),
  fetchUploadPhoto: jest.fn(),
}));

jest.unstable_mockModule('@profile-domain/repository/userRepository', () => ({
  userRepository: {
    invalidateCurrentUser: jest.fn(),
  },
}));

jest.unstable_mockModule('@/core/EventBus', () => ({
  emit: jest.fn(),
  EVENT: {
    SETTINGS_UPDATED: 'app:settings:updated',
  },
}));

const userRequestsMock = await import('@/api/requests/userRequests');
const { userRepository } = await import('@profile-domain/repository/userRepository');
const { emit, EVENT } = await import('@/core/EventBus');
const { profileService } = await import('@/services/profile/ProfileService.js');
const { DomainErrorCode } = await import('@error-module/domainErrorCode.js');

describe('ProfileService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('saveProfileSettings', () => {
    it('saves settings, invalidates queries, emits event on success', async () => {
      const settingsForm = { bio: 'new bio' };
      const mockResult = { bio: 'new bio' };
      userRequestsMock.fetchSaveSettings.mockResolvedValue(mockResult);

      const result = await profileService.saveProfileSettings(settingsForm);

      expect(userRequestsMock.fetchSaveSettings).toHaveBeenCalledWith(settingsForm, expect.objectContaining({ signal: expect.any(Object) }));
      expect(userRepository.invalidateCurrentUser).toHaveBeenCalled();
      expect(emit).toHaveBeenCalledWith(EVENT.SETTINGS_UPDATED, { settings: mockResult, updatedAt: expect.any(Number) });
      expect(result).toEqual({ success: true, data: mockResult });
    });

    it('returns error on validation failure', async () => {
      userRequestsMock.fetchSaveSettings.mockRejectedValue(new Error('validation'));

      const result = await profileService.saveProfileSettings({ bio: '' });

      expect(result.success).toBe(false);
      expect(result.code).toBe('VALIDATION_FAILED');
    });
  });

  describe('uploadProfilePhoto', () => {
    it('uploads photo and invalidates queries on success', async () => {
      const formData = new FormData();
      formData.append('photo', 'blob');
      const mockResult = { photoUrl: 'url' };
      userRequestsMock.fetchUploadPhoto.mockResolvedValue(mockResult);

      const result = await profileService.uploadProfilePhoto(formData);

      expect(userRequestsMock.fetchUploadPhoto).toHaveBeenCalledWith(formData, expect.objectContaining({ signal: expect.any(Object) }));
      expect(userRepository.invalidateCurrentUser).toHaveBeenCalled();
      expect(result).toEqual({ success: true, data: mockResult });
    });

    it('returns error on server failure', async () => {
      userRequestsMock.fetchUploadPhoto.mockRejectedValue(new Error('server'));

      const result = await profileService.uploadProfilePhoto(new FormData());

      expect(result.success).toBe(false);
      expect(result.code).toBe('SERVER_ERROR');
    });
  });

  describe('destroy', () => {
    it('does not throw', () => {
      expect(() => profileService.destroy()).not.toThrow();
    });
  });
});