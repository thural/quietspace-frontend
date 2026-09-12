import { describe, it, expect, jest, beforeEach } from '@jest/globals';

jest.unstable_mockModule('@/modules/cache', () => ({
  getQueryData: jest.fn(),
  setQueryData: jest.fn(),
  invalidateQueries: jest.fn(),
}));

const { getQueryData, setQueryData } = await import('@/modules/cache');
const { userRepository } = await import('@profile-domain/repository/userRepository');

describe('UserRepository', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('getCachedCurrentUser', () => {
    it('delegates to getQueryData with correct key', () => {
      const mockData = { id: 'u1', name: 'John' };
      getQueryData.mockReturnValue(mockData);

      const result = userRepository.getCachedCurrentUser();

      expect(getQueryData).toHaveBeenCalledWith(['user']);
      expect(result).toBe(mockData);
    });

    it('returns undefined when no cache exists', () => {
      getQueryData.mockReturnValue(undefined);

      const result = userRepository.getCachedCurrentUser();

      expect(result).toBeUndefined();
    });
  });

  describe('setCurrentUser', () => {
    it('delegates to setQueryData with correct key', () => {
      const mockData = { id: 'u1', name: 'John' };

      userRepository.setCurrentUser(mockData);

      expect(setQueryData).toHaveBeenCalledWith(['user'], mockData);
    });
  });

  describe('getCachedUserById', () => {
    it('delegates to getQueryData with correct key', () => {
      const mockData = { id: 'u1', name: 'John' };
      getQueryData.mockReturnValue(mockData);

      const result = userRepository.getCachedUserById('u1');

      expect(getQueryData).toHaveBeenCalledWith(['users', 'u1']);
      expect(result).toBe(mockData);
    });
  });

  describe('setUserById', () => {
    it('delegates to setQueryData with correct key', () => {
      const mockData = { id: 'u1', name: 'John' };

      userRepository.setUserById('u1', mockData);

      expect(setQueryData).toHaveBeenCalledWith(['users', 'u1'], mockData);
    });
  });

  describe('getCachedFollowers', () => {
    it('delegates to getQueryData with correct key', () => {
      const mockData = [{ id: 'u2' }];
      getQueryData.mockReturnValue(mockData);

      const result = userRepository.getCachedFollowers('u1');

      expect(getQueryData).toHaveBeenCalledWith(['followers', { id: 'u1' }]);
      expect(result).toBe(mockData);
    });
  });

  describe('setFollowers', () => {
    it('delegates to setQueryData with correct key', () => {
      const mockData = [{ id: 'u2' }];

      userRepository.setFollowers('u1', mockData);

      expect(setQueryData).toHaveBeenCalledWith(['followers', { id: 'u1' }], mockData);
    });
  });

  describe('getCachedFollowings', () => {
    it('delegates to getQueryData with correct key', () => {
      const mockData = [{ id: 'u2' }];
      getQueryData.mockReturnValue(mockData);

      const result = userRepository.getCachedFollowings('u1');

      expect(getQueryData).toHaveBeenCalledWith(['followings', { id: 'u1' }]);
      expect(result).toBe(mockData);
    });
  });

  describe('setFollowings', () => {
    it('delegates to setQueryData with correct key', () => {
      const mockData = [{ id: 'u2' }];

      userRepository.setFollowings('u1', mockData);

      expect(setQueryData).toHaveBeenCalledWith(['followings', { id: 'u1' }], mockData);
    });
  });

  describe('getCachedUserPosts', () => {
    it('delegates to getQueryData with correct key', () => {
      const mockData = { pages: [] };
      getQueryData.mockReturnValue(mockData);

      const result = userRepository.getCachedUserPosts('u1');

      expect(getQueryData).toHaveBeenCalledWith(['posts', 'u1']);
      expect(result).toBe(mockData);
    });
  });

  describe('setUserPosts', () => {
    it('delegates to setQueryData with correct key', () => {
      const mockData = { pages: [] };

      userRepository.setUserPosts('u1', mockData);

      expect(setQueryData).toHaveBeenCalledWith(['posts', 'u1'], mockData);
    });
  });

  describe('getCachedRepliedPosts', () => {
    it('delegates to getQueryData with correct key', () => {
      const mockData = { pages: [] };
      getQueryData.mockReturnValue(mockData);

      const result = userRepository.getCachedRepliedPosts('u1');

      expect(getQueryData).toHaveBeenCalledWith(['posts', 'u1', 'replied']);
      expect(result).toBe(mockData);
    });
  });

  describe('setRepliedPosts', () => {
    it('delegates to setQueryData with correct key', () => {
      const mockData = { pages: [] };

      userRepository.setRepliedPosts('u1', mockData);

      expect(setQueryData).toHaveBeenCalledWith(['posts', 'u1', 'replied'], mockData);
    });
  });

  describe('getCachedSavedPosts', () => {
    it('delegates to getQueryData with correct key', () => {
      const mockData = { pages: [] };
      getQueryData.mockReturnValue(mockData);

      const result = userRepository.getCachedSavedPosts('u1');

      expect(getQueryData).toHaveBeenCalledWith(['posts', 'u1', 'saved']);
      expect(result).toBe(mockData);
    });
  });

  describe('setSavedPosts', () => {
    it('delegates to setQueryData with correct key', () => {
      const mockData = { pages: [] };

      userRepository.setSavedPosts('u1', mockData);

      expect(setQueryData).toHaveBeenCalledWith(['posts', 'u1', 'saved'], mockData);
    });
  });
});
