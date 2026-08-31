import { describe, it, expect, beforeEach, afterEach, jest } from '@jest/globals';

jest.unstable_mockModule('@/api/client.js', () => ({
  default: { get: jest.fn(), post: jest.fn(), put: jest.fn(), delete: jest.fn() }
}));

jest.unstable_mockModule('@/api/queries/useUserQueryCache.js', () => ({
  getSignedUserElseThrow: jest.fn(() => ({
    id: 'user-1',
    settings: { bio: 'test bio', isPrivateAccount: false }
  }))
}));

jest.unstable_mockModule('@/services/data/useUserData.js', () => ({
  saveProfileSettings: jest.fn(() => Promise.resolve())
}));

const { createProfileSettings } = await import('@/services/hook/profile/profileSettingsService.js');

describe('createProfileSettings', () => {
  let settings;

  beforeEach(() => {
    settings = createProfileSettings();
  });

  afterEach(() => {
    settings.destroy();
  });

  it('should initialize with user settings', () => {
    expect(settings.settings).toEqual({ bio: 'test bio', isPrivateAccount: false });
  });

  it('should expose user', () => {
    expect(settings.user).toBeDefined();
    expect(settings.user.id).toBe('user-1');
  });

  it('should not be pending initially', () => {
    expect(settings.isPending).toBe(false);
  });

  it('should update bio via handleChange', () => {
    const event = { target: { name: 'bio', value: 'new bio' } };
    settings.handleChange(event);
    expect(settings.settings.bio).toBe('new bio');
  });

  it('should update isPrivateAccount via handleSwitchChange', () => {
    const event = { currentTarget: { name: 'isPrivateAccount', checked: true } };
    settings.handleSwitchChange(event);
    expect(settings.settings.isPrivateAccount).toBe(true);
  });

  it('should provide subscribe method', () => {
    expect(typeof settings.subscribe).toBe('function');
  });

  it('should notify subscribers on state change', () => {
    const listener = jest.fn();
    settings.subscribe(listener);
    settings.handleChange({ target: { name: 'bio', value: 'updated' } });
    expect(listener).toHaveBeenCalled();
  });

  it('should destroy without errors', () => {
    expect(() => settings.destroy()).not.toThrow();
  });
});
