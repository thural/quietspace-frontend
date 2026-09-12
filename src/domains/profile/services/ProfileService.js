import { fetchSaveSettings, fetchUploadPhoto } from "@/api/requests/userRequests";
import { userRepository } from "@profile-domain/repository/userRepository";
import { emit, EVENT } from "@/core/EventBus";
import { DomainErrorCode } from "@error-module/domainErrorCode.js";

export class ProfileService {
  async saveProfileSettings(settingsForm) {
    try {
      const data = await fetchSaveSettings(settingsForm);
      userRepository.invalidateCurrentUser();
      emit(EVENT.SETTINGS_UPDATED, { settings: data, updatedAt: Date.now() });
      return { success: true, data };
    } catch (error) {
      return {
        success: false,
        error: error.message,
        code: DomainErrorCode.VALIDATION_FAILED,
      };
    }
  }

  async uploadProfilePhoto(formData) {
    try {
      const data = await fetchUploadPhoto(formData);
      userRepository.invalidateCurrentUser();
      return { success: true, data };
    } catch (error) {
      return {
        success: false,
        error: error.message,
        code: DomainErrorCode.SERVER_ERROR,
      };
    }
  }

  destroy() {}
}

export const profileService = new ProfileService();

export function createMockProfileService(overrides = {}) {
  return {
    saveProfileSettings: async () => ({ success: true, data: {} }),
    uploadProfilePhoto: async () => ({ success: true, data: {} }),
    destroy: () => {},
    ...overrides,
  };
}