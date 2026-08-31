import { describe, it, expect, jest, beforeEach } from '@jest/globals';

jest.unstable_mockModule('@/api/requests/userRequests', () => ({
  fetchBlockUserById: jest.fn(),
  fetchFollowers: jest.fn(),
  fetchFollowings: jest.fn(),
  fetchSaveSettings: jest.fn(),
  fetchToggleFollow: jest.fn(),
  fetchUploadPhoto: jest.fn(),
  fetchUser: jest.fn(),
  fetchUserById: jest.fn(),
  fetchUsersByQuery: jest.fn(),
}));

jest.unstable_mockModule('@/api/queries/useUserQueryCache', () => ({
  getSignedUser: jest.fn(() => ({ id: 'me' })),
}));

jest.unstable_mockModule('@/core/queryCache', () => ({
  getQueryData: jest.fn(),
  setQueryData: jest.fn(),
  removeQueryData: jest.fn(),
  invalidateQueries: jest.fn(),
  getCacheSize: jest.fn(),
  configureQueryCache: jest.fn(),
  getQueryCacheConfig: jest.fn(),
  clearQueryCache: jest.fn(),
  createQueryClient: jest.fn(),
}));

jest.unstable_mockModule('@/services/store/zustand', () => ({
  useAuthStore: { getState: jest.fn(() => ({ isAuthenticated: true })) },
}));

jest.unstable_mockModule('@/utils/fetchUtils', () => ({
  buildPageParams: jest.fn((pageNumber, pageSize) => `?page-number=${pageNumber}&page-size=${pageSize}`),
  getNextPageParam: jest.fn(() => null),
}));

jest.unstable_mockModule('@/core/EventBus', () => ({
  emit: jest.fn(),
  EVENT: {
    USER_FOLLOWED: 'app:user:followed',
    USER_UNFOLLOWED: 'app:user:unfollowed',
  },
}));

const userRequestsMock = await import('@/api/requests/userRequests');
const { emit, EVENT } = await import('@/core/EventBus');
const {
  getCurrentUser,
  queryUsers,
  getUserById,
  getFollowers,
  getFollowings,
  toggleFollow,
  blockUser,
  saveProfileSettings,
  uploadProfilePhoto,
} = await import('@/services/data/useUserData.js');

describe('useUserData', () => {
  beforeEach(() => {
    emit.mockClear();
  });

  describe('getCurrentUser', () => {
    it('fetches current user and caches it', async () => {
      userRequestsMock.fetchUser.mockResolvedValue({ id: 'me', username: 'alice' });

      const result = await getCurrentUser();

      expect(userRequestsMock.fetchUser).toHaveBeenCalled();
      expect(result).toEqual({ id: 'me', username: 'alice' });
    });
  });

  describe('queryUsers', () => {
    it('filters out the signed user and calls callback', async () => {
      const { getSignedUser } = await import('@/api/queries/useUserQueryCache');
      getSignedUser.mockReturnValue({ id: 'me' });
      userRequestsMock.fetchUsersByQuery.mockResolvedValue({
        content: [
          { id: 'me', username: 'me' },
          { id: 'u1', username: 'u1' },
        ],
      });

      const callback = jest.fn();
      const result = await queryUsers('alice', callback);

      expect(userRequestsMock.fetchUsersByQuery).toHaveBeenCalledWith('alice');
      expect(callback).toHaveBeenCalledWith([{ id: 'u1', username: 'u1' }]);
      expect(result).toEqual({ content: [{ id: 'me', username: 'me' }, { id: 'u1', username: 'u1' }] });
    });
  });

  describe('getUserById', () => {
    it('fetches a user by id and caches the result', async () => {
      userRequestsMock.fetchUserById.mockResolvedValue({ id: 'u1', username: 'u1' });

      const result = await getUserById('u1');

      expect(userRequestsMock.fetchUserById).toHaveBeenCalledWith('u1');
      expect(result).toEqual({ id: 'u1', username: 'u1' });
    });
  });

  describe('getFollowers', () => {
    it('fetches followers with pagination params', async () => {
      userRequestsMock.fetchFollowers.mockResolvedValue({ content: [] });

      const result = await getFollowers('u1', 1);

      expect(userRequestsMock.fetchFollowers).toHaveBeenCalledWith('u1', '?page-number=1&page-size=9');
      expect(result).toEqual({ content: [] });
    });
  });

  describe('getFollowings', () => {
    it('fetches followings with pagination params', async () => {
      userRequestsMock.fetchFollowings.mockResolvedValue({ content: [] });

      const result = await getFollowings('u1', 1);

      expect(userRequestsMock.fetchFollowings).toHaveBeenCalledWith('u1', '?page-number=1&page-size=9');
      expect(result).toEqual({ content: [] });
    });
  });

  describe('toggleFollow', () => {
    beforeEach(() => {
      userRequestsMock.fetchToggleFollow.mockReset();
    });

    it('emits USER_FOLLOWED when toggling to following', async () => {
      userRequestsMock.fetchToggleFollow.mockResolvedValue({ following: true });

      const result = await toggleFollow('u1');

      expect(emit).toHaveBeenCalledWith(EVENT.USER_FOLLOWED, expect.objectContaining({ userId: 'u1' }));
      expect(result).toEqual({ following: true });
    });

    it('emits USER_UNFOLLOWED when toggling to not following', async () => {
      userRequestsMock.fetchToggleFollow.mockResolvedValue({ following: false });

      const result = await toggleFollow('u1');

      expect(emit).toHaveBeenCalledWith(EVENT.USER_UNFOLLOWED, expect.objectContaining({ userId: 'u1' }));
      expect(result).toEqual({ following: false });
    });
  });

  describe('blockUser', () => {
    it('blocks a user and invalidates followings and followers queries', async () => {
      const { invalidateQueries } = await import('@/core/queryCache');
      userRequestsMock.fetchBlockUserById.mockResolvedValue({ blocked: true });

      const result = await blockUser('u1');

      expect(userRequestsMock.fetchBlockUserById).toHaveBeenCalledWith('u1');
      expect(invalidateQueries).toHaveBeenCalledWith(['followings', 'u1']);
      expect(invalidateQueries).toHaveBeenCalledWith(['followers', 'u1']);
      expect(result).toEqual({ blocked: true });
    });
  });

  describe('saveProfileSettings', () => {
    it('saves settings and invalidates the user query', async () => {
      const { invalidateQueries } = await import('@/core/queryCache');
      userRequestsMock.fetchSaveSettings.mockResolvedValue({ saved: true });

      const result = await saveProfileSettings({ displayName: 'Alice' });

      expect(userRequestsMock.fetchSaveSettings).toHaveBeenCalledWith({ displayName: 'Alice' });
      expect(invalidateQueries).toHaveBeenCalledWith(['user']);
      expect(result).toEqual({ saved: true });
    });
  });

  describe('uploadProfilePhoto', () => {
    it('uploads a photo and invalidates the user query', async () => {
      const { invalidateQueries } = await import('@/core/queryCache');
      const formData = new FormData();
      userRequestsMock.fetchUploadPhoto.mockResolvedValue({ photoUrl: 'http://img' });

      const result = await uploadProfilePhoto(formData);

      expect(userRequestsMock.fetchUploadPhoto).toHaveBeenCalledWith(formData);
      expect(invalidateQueries).toHaveBeenCalledWith(['user']);
      expect(result).toEqual({ photoUrl: 'http://img' });
    });
  });
});
