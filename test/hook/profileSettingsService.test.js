import { describe, it, expect, jest, beforeEach } from '@jest/globals';

jest.unstable_mockModule('@/api/queries/useUserQueryCache.js', () => ({
  getSignedUserElseThrow: jest.fn(() => ({ id: 'u1', settings: { notify: true } })),
}));

jest.unstable_mockModule('@/services/data/useUserData.js', () => ({
  saveProfileSettings: jest.fn(() => Promise.resolve({})),
}));

jest.unstable_mockModule('@/core/createStore.js', () => ({
  createStore: jest.fn((initial) => {
    let state = { ...initial };
    return {
      getState: () => state,
      setState: (patch) => { state = { ...state, ...patch }; },
      subscribe: jest.fn(() => jest.fn()),
      destroy: jest.fn(),
    };
  }),
}));

jest.unstable_mockModule('@/core/EventBus', () => ({
  emit: jest.fn(),
  EVENT: { SETTINGS_UPDATED: 'app:settings:updated' },
}));

const { saveProfileSettings } = await import('@/services/data/useUserData.js');
const { emit, EVENT } = await import('@/core/EventBus');
const { createProfileSettings } = await import('@/services/hook/profile/profileSettingsService.js');

describe('profileSettingsService EventBus broadcast', () => {
  beforeEach(() => {
    emit.mockClear();
    saveProfileSettings.mockClear();
  });

  it('emits SETTINGS_UPDATED after a successful handleSubmit', async () => {
    const controller = createProfileSettings();
    controller.handleSubmit();

    // allow the .finally() callback to run
    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(saveProfileSettings).toHaveBeenCalled();
    expect(emit).toHaveBeenCalledWith(EVENT.SETTINGS_UPDATED, expect.objectContaining({ settings: expect.any(Object) }));
  });
});
