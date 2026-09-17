import { fetchSaveSettings, fetchUploadPhoto } from "@/api/requests/userRequests";
import { userRepository } from "@profile-domain/repository/userRepository";
import { emit, EVENT } from "@/core/EventBus";
import { DomainErrorCode } from "@error-module/domainErrorCode.js";

export class ProfileService {
  #abortController;

  constructor() {
    this.#abortController = new AbortController();
    this.signal = this.#abortController.signal;
  }

  async saveProfileSettings(settingsForm, { signal } = {}) {
    try {
      const data = await fetchSaveSettings(settingsForm, { signal: signal || this.signal });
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

  async uploadProfilePhoto(formData, { signal } = {}) {
    try {
      const data = await fetchUploadPhoto(formData, { signal: signal || this.signal });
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

  abort() {
    this.#abortController.abort();
    this.#abortController = new AbortController();
    this.signal = this.#abortController.signal;
  }

  destroy() {
    this.abort();
  }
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