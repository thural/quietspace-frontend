import { describe, it, expect, jest, beforeEach } from '@jest/globals';

jest.unstable_mockModule('@/modules/store/stores.js', () => ({
  useAuthStore: {
    getState: jest.fn(),
  },
}));

const { useAuthStore } = await import('@/modules/store/stores.js');
const { getSignedUser, getSignedUserElseThrow } = await import('@/modules/store/selectors.js');

describe('user utils', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('getSignedUser', () => {
    it('returns user when authenticated', () => {
      const mockUser = { id: 'u1', name: 'John' };
      useAuthStore.getState.mockReturnValue({ data: mockUser });

      const result = getSignedUser();

      expect(useAuthStore.getState).toHaveBeenCalled();
      expect(result).toEqual(mockUser);
    });

    it('returns null when not authenticated', () => {
      useAuthStore.getState.mockReturnValue({ data: null });

      const result = getSignedUser();

      expect(result).toBeNull();
    });

    it('returns null when data is undefined', () => {
      useAuthStore.getState.mockReturnValue({});

      const result = getSignedUser();

      expect(result).toBeNull();
    });

    it('returns null when data has no id', () => {
      useAuthStore.getState.mockReturnValue({ data: { name: 'John' } });

      const result = getSignedUser();

      expect(result).toBeNull();
    });
  });

  describe('getSignedUserElseThrow', () => {
    it('returns user when authenticated', () => {
      const mockUser = { id: 'u1', name: 'John' };
      useAuthStore.getState.mockReturnValue({ data: mockUser });

      const result = getSignedUserElseThrow();

      expect(result).toEqual(mockUser);
    });

    it('throws when not authenticated', () => {
      useAuthStore.getState.mockReturnValue({ data: null });

      expect(() => getSignedUserElseThrow()).toThrow('No signed-in user');
    });

    it('throws when data is undefined', () => {
      useAuthStore.getState.mockReturnValue({});

      expect(() => getSignedUserElseThrow()).toThrow('No signed-in user');
    });
  });
});
