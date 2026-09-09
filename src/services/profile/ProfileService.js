import { fetchSaveSettings, fetchUploadPhoto } from "@/api/requests/userRequests";
import { invalidateQueries } from "@/modules/cache";
import { emit, EVENT } from "@/core/EventBus";
import { DomainErrorCode } from "@/services/types";

export class ProfileService {
  async saveProfileSettings(settingsForm) {
    try {
      const data = await fetchSaveSettings(settingsForm);
      invalidateQueries(["user"]);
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
      invalidateQueries(["user"]);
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