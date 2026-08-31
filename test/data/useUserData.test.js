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
  buildPageParams: jest.fn(() => ({})),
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
const { toggleFollow } = await import('@/services/data/useUserData.js');

describe('useUserData follow broadcasts', () => {
  beforeEach(() => {
    emit.mockClear();
    userRequestsMock.fetchToggleFollow.mockReset();
  });

  it('toggleFollow emits USER_FOLLOWED when now following', async () => {
    userRequestsMock.fetchToggleFollow.mockResolvedValue({ following: true });

    await toggleFollow('u1');

    expect(emit).toHaveBeenCalledWith(EVENT.USER_FOLLOWED, expect.objectContaining({ userId: 'u1' }));
  });

  it('toggleFollow emits USER_UNFOLLOWED when now not following', async () => {
    userRequestsMock.fetchToggleFollow.mockResolvedValue({ following: false });

    await toggleFollow('u1');

    expect(emit).toHaveBeenCalledWith(EVENT.USER_UNFOLLOWED, expect.objectContaining({ userId: 'u1' }));
  });
});
