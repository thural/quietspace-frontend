import { describe, it, expect, jest, beforeEach } from '@jest/globals';

jest.unstable_mockModule('@/api/requests/userRequests', () => ({
  fetchUser: jest.fn(),
  fetchUserById: jest.fn(),
  fetchUsersByQuery: jest.fn(),
  fetchFollowers: jest.fn(),
  fetchFollowings: jest.fn(),
  fetchToggleFollow: jest.fn(),
  fetchBlockUserById: jest.fn(),
  fetchSaveSettings: jest.fn(),
  fetchUploadPhoto: jest.fn(),
}));

jest.unstable_mockModule('@/services/repositories/userRepository', () => ({
  userRepository: {
    setCurrentUser: jest.fn(),
    setUserById: jest.fn(),
    setFollowers: jest.fn(),
    setFollowings: jest.fn(),
    invalidateQueries: jest.fn(),
  },
}));

jest.unstable_mockModule('@/modules/cache', () => ({
  invalidateQueries: jest.fn(),
}));

jest.unstable_mockModule('@/core/EventBus', () => ({
  emit: jest.fn(),
  EVENT: {
    USER_FOLLOWED: 'app:user:followed',
    USER_UNFOLLOWED: 'app:user:unfollowed',
    SETTINGS_UPDATED: 'app:settings:updated',
  },
}));

jest.unstable_mockModule('@/modules/fetch', () => ({
  buildPageParams: jest.fn((page, size) => `?page=${page}&size=${size}`),
}));

const userRequestsMock = await import('@/api/requests/userRequests');
const { userRepository } = await import('@/services/repositories/userRepository');
const { emit, EVENT } = await import('@/core/EventBus');
const { invalidateQueries } = await import('@/modules/cache');
const { userService } = await import('@/services/user/UserService.js');
const { DomainErrorCode } = await import('@/services/types');

describe('UserService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('getCurrentUser', () => {
    it('fetches current user and stores in repository', async () => {
      const mockUser = { id: 'u1', username: 'test' };
      userRequestsMock.fetchUser.mockResolvedValue(mockUser);

      const result = await userService.getCurrentUser();

      expect(userRequestsMock.fetchUser).toHaveBeenCalled();
      expect(userRepository.setCurrentUser).toHaveBeenCalledWith(mockUser);
      expect(result).toEqual({ success: true, data: mockUser });
    });

    it('returns error on network failure', async () => {
      userRequestsMock.fetchUser.mockRejectedValue(new Error('network'));

      const result = await userService.getCurrentUser();

      expect(result.success).toBe(false);
      expect(result.code).toBe('NETWORK_ERROR');
    });
  });

  describe('queryUsers', () => {
    it('queries users on success', async () => {
      const mockResult = { content: [{ id: 'u2' }] };
      userRequestsMock.fetchUsersByQuery.mockResolvedValue(mockResult);

      const result = await userService.queryUsers('test');

      expect(userRequestsMock.fetchUsersByQuery).toHaveBeenCalledWith('test');
      expect(result).toEqual({ success: true, data: mockResult });
    });

    it('returns error on network failure', async () => {
      userRequestsMock.fetchUsersByQuery.mockRejectedValue(new Error('network'));

      const result = await userService.queryUsers('test');

      expect(result.success).toBe(false);
      expect(result.code).toBe('NETWORK_ERROR');
    });
  });

  describe('getUserById', () => {
    it('fetches user by id and stores in repository', async () => {
      const mockUser = { id: 'u1' };
      userRequestsMock.fetchUserById.mockResolvedValue(mockUser);

      const result = await userService.getUserById('u1');

      expect(userRequestsMock.fetchUserById).toHaveBeenCalledWith('u1');
      expect(userRepository.setUserById).toHaveBeenCalledWith('u1', mockUser);
      expect(result).toEqual({ success: true, data: mockUser });
    });
  });

  describe('getFollowers', () => {
    it('fetches followers with page params', async () => {
      const mockFollowers = { content: [{ id: 'u2' }] };
      userRequestsMock.fetchFollowers.mockResolvedValue(mockFollowers);

      const result = await userService.getFollowers('u1', 0);

      expect(userRequestsMock.fetchFollowers).toHaveBeenCalledWith('u1', '?page=0&size=9');
      expect(userRepository.setFollowers).toHaveBeenCalledWith('u1', mockFollowers);
      expect(result).toEqual({ success: true, data: mockFollowers });
    });
  });

  describe('getFollowings', () => {
    it('fetches followings with page params', async () => {
      const mockFollowings = { content: [{ id: 'u2' }] };
      userRequestsMock.fetchFollowings.mockResolvedValue(mockFollowings);

      const result = await userService.getFollowings('u1', 0);

      expect(userRequestsMock.fetchFollowings).toHaveBeenCalledWith('u1', '?page=0&size=9');
      expect(userRepository.setFollowings).toHaveBeenCalledWith('u1', mockFollowings);
      expect(result).toEqual({ success: true, data: mockFollowings });
    });
  });

  describe('toggleFollow', () => {
    it('toggles follow and invalidates queries on success', async () => {
      const mockResult = { following: true };
      userRequestsMock.fetchToggleFollow.mockResolvedValue(mockResult);

      const result = await userService.toggleFollow('u2');

      expect(userRequestsMock.fetchToggleFollow).toHaveBeenCalledWith('u2');
      expect(invalidateQueries).toHaveBeenCalledWith(['followings', 'u2']);
      expect(invalidateQueries).toHaveBeenCalledWith(['followers', 'u2']);
      expect(emit).toHaveBeenCalledWith(EVENT.USER_FOLLOWED, { userId: 'u2', followedAt: expect.any(Number) });
      expect(result).toEqual({ success: true, data: mockResult });
    });

    it('emits unfollowed event when unfollowing', async () => {
      userRequestsMock.fetchToggleFollow.mockResolvedValue({ following: false });

      const result = await userService.toggleFollow('u2');

      expect(emit).toHaveBeenCalledWith(EVENT.USER_UNFOLLOWED, { userId: 'u2', unfollowedAt: expect.any(Number) });
      expect(result).toEqual({ success: true, data: { following: false } });
    });

    it('returns error on server failure', async () => {
      userRequestsMock.fetchToggleFollow.mockRejectedValue(new Error('server'));

      const result = await userService.toggleFollow('u2');

      expect(result.success).toBe(false);
      expect(result.code).toBe('SERVER_ERROR');
    });
  });

  describe('blockUser', () => {
    it('blocks user and invalidates queries', async () => {
      const mockResult = { blocked: true };
      userRequestsMock.fetchBlockUserById.mockResolvedValue(mockResult);

      const result = await userService.blockUser('u2');

      expect(userRequestsMock.fetchBlockUserById).toHaveBeenCalledWith('u2');
      expect(invalidateQueries).toHaveBeenCalledWith(['followings', 'u2']);
      expect(invalidateQueries).toHaveBeenCalledWith(['followers', 'u2']);
      expect(result).toEqual({ success: true, data: mockResult });
    });
  });

  describe('destroy', () => {
    it('does not throw', () => {
      expect(() => userService.destroy()).not.toThrow();
    });
  });
});