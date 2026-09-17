import { describe, it, expect, jest, beforeEach } from '@jest/globals';

jest.unstable_mockModule('@/api/requests/postRequests', () => ({
  fetchVotePoll: jest.fn(),
}));

jest.unstable_mockModule('@feed-domain/repository/postRepository', () => ({
  postRepository: {
    getCachedPostById: jest.fn(),
    updatePost: jest.fn(),
  },
}));

const postRequestsMock = await import('@/api/requests/postRequests');
const { postRepository } = await import('@feed-domain/repository/postRepository');
const { pollService } = await import('@/services/poll/PollService.js');
const { DomainErrorCode } = await import('@error-module/domainErrorCode.js');

describe('PollService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('votePoll', () => {
    it('votes on poll and updates post cache on success', async () => {
      const voteData = { optionId: 'opt1' };
      const mockResult = { pollUpdated: true };
      postRequestsMock.fetchVotePoll.mockResolvedValue(mockResult);
      postRepository.getCachedPostById.mockReturnValue({ id: 'p1' });

      const result = await pollService.votePoll('p1', voteData);

      expect(postRequestsMock.fetchVotePoll).toHaveBeenCalledWith(voteData, expect.objectContaining({ signal: expect.any(Object) }));
      expect(postRepository.getCachedPostById).toHaveBeenCalledWith('p1');
      expect(postRepository.updatePost).toHaveBeenCalledWith({ id: 'p1' });
      expect(result).toEqual({ success: true, data: mockResult });
    });

    it('does not update cache if post not in cache', async () => {
      const voteData = { optionId: 'opt1' };
      const mockResult = { pollUpdated: true };
      postRequestsMock.fetchVotePoll.mockResolvedValue(mockResult);
      postRepository.getCachedPostById.mockReturnValue(undefined);

      const result = await pollService.votePoll('p1', voteData);

      expect(postRepository.updatePost).not.toHaveBeenCalled();
      expect(result).toEqual({ success: true, data: mockResult });
    });

    it('returns error result on network failure', async () => {
      postRequestsMock.fetchVotePoll.mockRejectedValue(new Error('network'));

      const result = await pollService.votePoll('p1', { optionId: 'opt1' });

      expect(result.success).toBe(false);
      expect(result.code).toBe('NETWORK_ERROR');
    });
  });

  describe('destroy', () => {
    it('does not throw', () => {
      expect(() => pollService.destroy()).not.toThrow();
    });
  });
});