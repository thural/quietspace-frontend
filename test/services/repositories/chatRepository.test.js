import { describe, it, expect, jest, beforeEach } from '@jest/globals';

jest.unstable_mockModule('@/modules/cache', () => ({
  getQueryData: jest.fn(),
  setQueryData: jest.fn(),
}));

jest.unstable_mockModule('@/modules/utils/data', () => ({
  DataUtils: {
    pushToPageContent: jest.fn(),
    getInitInfinitePagesObject: jest.fn(),
    transformInfinitePages: jest.fn(),
    isPageIncludesEntity: jest.fn(),
    filterPageContentById: jest.fn(),
    setEntityContentSeen: jest.fn(),
  },
}));

jest.unstable_mockModule('@/utils/errorUtils.js', () => ({
  isClientError: jest.fn(),
  isServerError: jest.fn(),
  isNetworkError: jest.fn(),
}));

jest.unstable_mockModule('@/constants/params', () => ({
  DEFAULT_PAGE_SIZE: 20,
}));

const { getQueryData, setQueryData } = await import('@/modules/cache');
const { DataUtils } = await import('@/modules/utils/data');
const { chatRepository } = await import('@chat-domain/repository/chatRepository');

describe('ChatRepository', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('getCachedChats', () => {
    it('delegates to getQueryData with correct key', () => {
      const mockData = [{ id: 'chat1' }];
      getQueryData.mockReturnValue(mockData);

      const result = chatRepository.getCachedChats();

      expect(getQueryData).toHaveBeenCalledWith(['chats']);
      expect(result).toBe(mockData);
    });
  });

  describe('setChats', () => {
    it('delegates to setQueryData with correct key', () => {
      const mockData = [{ id: 'chat1' }];

      chatRepository.setChats(mockData);

      expect(setQueryData).toHaveBeenCalledWith(['chats'], mockData);
    });
  });

  describe('getCachedChatById', () => {
    it('delegates to getQueryData with correct key', () => {
      const mockData = { id: 'chat1' };
      getQueryData.mockReturnValue(mockData);

      const result = chatRepository.getCachedChatById('chat1');

      expect(getQueryData).toHaveBeenCalledWith(['chats', 'chat1']);
      expect(result).toBe(mockData);
    });
  });

  describe('setChatById', () => {
    it('delegates to setQueryData with correct key', () => {
      const mockData = { id: 'chat1' };

      chatRepository.setChatById('chat1', mockData);

      expect(setQueryData).toHaveBeenCalledWith(['chats', 'chat1'], mockData);
    });
  });

  describe('getCachedMessages', () => {
    it('delegates to getQueryData with correct key', () => {
      const mockData = { pages: [] };
      getQueryData.mockReturnValue(mockData);

      const result = chatRepository.getCachedMessages('chat1');

      expect(getQueryData).toHaveBeenCalledWith(['chats', 'chat1', 'messages']);
      expect(result).toBe(mockData);
    });
  });

  describe('setMessages', () => {
    it('delegates to setQueryData with correct key', () => {
      const mockData = { pages: [] };

      chatRepository.setMessages('chat1', mockData);

      expect(setQueryData).toHaveBeenCalledWith(['chats', 'chat1', 'messages'], mockData);
    });
  });

  describe('updateChatCache', () => {
    it('updates recentMessage for matching chat', () => {
      const mockChats = [
        { id: 'chat1', recentMessage: { id: 'm1' } },
        { id: 'chat2', recentMessage: { id: 'm2' } },
      ];
      const message = { chatId: 'chat2', id: 'm3', text: 'hello' };

      getQueryData.mockReturnValue(mockChats);

      chatRepository.updateChatCache(message);

      expect(setQueryData).toHaveBeenCalledWith(['chats'], [
        { id: 'chat1', recentMessage: { id: 'm1' } },
        { id: 'chat2', recentMessage: message },
      ]);
    });

    it('no-op when no cache exists', () => {
      getQueryData.mockReturnValue(undefined);

      chatRepository.updateChatCache({ chatId: 'chat1' });

      expect(setQueryData).not.toHaveBeenCalled();
    });
  });

  describe('updateInitChatCache', () => {
    it('replaces placeholder chat with matching id', () => {
      const mockChats = [
        { id: '-1' },
        { id: 'chat1', name: 'existing' },
      ];
      const chatBody = { id: '-1', name: 'new chat' };

      getQueryData.mockReturnValue(mockChats);

      chatRepository.updateInitChatCache(chatBody);

      expect(setQueryData).toHaveBeenCalledWith(['chats'], [
        chatBody,
        { id: 'chat1', name: 'existing' },
      ]);
    });
  });

  describe('insertInitChatCache', () => {
    it('appends to existing list', () => {
      const mockChats = [{ id: 'chat1' }];
      const chatBody = { id: 'chat2' };

      getQueryData.mockReturnValue(mockChats);

      chatRepository.insertInitChatCache(chatBody);

      expect(setQueryData).toHaveBeenCalledWith(['chats'], [{ id: 'chat1' }, chatBody]);
    });

    it('creates new list when no cache exists', () => {
      const chatBody = { id: 'chat1' };

      getQueryData.mockReturnValue(undefined);

      chatRepository.insertInitChatCache(chatBody);

      expect(setQueryData).toHaveBeenCalledWith(['chats'], [chatBody]);
    });
  });

  describe('removeChatCache', () => {
    it('filters out chat by id', () => {
      const mockChats = [{ id: 'chat1' }, { id: 'chat2' }];

      getQueryData.mockReturnValue(mockChats);

      chatRepository.removeChatCache('chat1');

      expect(setQueryData).toHaveBeenCalledWith(['chats'], [{ id: 'chat2' }]);
    });

    it('no-op when no cache exists', () => {
      getQueryData.mockReturnValue(undefined);

      chatRepository.removeChatCache('chat1');

      expect(setQueryData).not.toHaveBeenCalled();
    });
  });

  describe('insertMessage', () => {
    it('pushes to existing page when cache exists', () => {
      const mockCached = { pages: [{ page: { number: 1 }, content: [{ id: 'm1' }] }] };
      const messageBody = { chatId: 'chat1', id: 'm2' };
      const transformedData = { pages: [{ page: { number: 1 }, content: [messageBody, { id: 'm1' }] }] };

      getQueryData.mockReturnValue(mockCached);
      DataUtils.pushToPageContent.mockReturnValue(transformedData);

      chatRepository.insertMessage(messageBody);

      expect(getQueryData).toHaveBeenCalledWith(['chats', 'chat1', 'messages']);
      expect(DataUtils.pushToPageContent).toHaveBeenCalledWith(mockCached, messageBody, expect.any(Function));
      expect(setQueryData).toHaveBeenCalledWith(['chats', 'chat1', 'messages'], transformedData);
    });

    it('creates init page object when no cache exists', () => {
      const messageBody = { chatId: 'chat1', id: 'm1' };
      const initData = { pages: [{ page: { number: 0 }, content: [messageBody] }] };

      getQueryData.mockReturnValue(undefined);
      DataUtils.getInitInfinitePagesObject.mockReturnValue(initData);

      chatRepository.insertMessage(messageBody);

      expect(DataUtils.getInitInfinitePagesObject).toHaveBeenCalledWith(20, [messageBody]);
      expect(setQueryData).toHaveBeenCalledWith(['chats', 'chat1', 'messages'], initData);
    });
  });

  describe('deleteMessage', () => {
    it('filters from cached data when cache exists', () => {
      const mockCached = { pages: [{ content: [{ id: 'm1' }, { id: 'm2' }] }] };
      const transformedData = { pages: [{ content: [{ id: 'm2' }] }] };

      getQueryData.mockReturnValue(mockCached);
      DataUtils.transformInfinitePages.mockReturnValue(transformedData);

      chatRepository.deleteMessage('chat1', 'm1');

      expect(DataUtils.transformInfinitePages).toHaveBeenCalledWith(
        mockCached, 'm1', DataUtils.isPageIncludesEntity, DataUtils.filterPageContentById
      );
      expect(setQueryData).toHaveBeenCalledWith(['chats', 'chat1', 'messages'], transformedData);
    });

    it('no-op when no cache exists', () => {
      getQueryData.mockReturnValue(undefined);

      chatRepository.deleteMessage('chat1', 'm1');

      expect(setQueryData).not.toHaveBeenCalled();
    });
  });

  describe('setMessageSeen', () => {
    it('transforms cached data when cache exists', () => {
      const mockCached = { pages: [{ content: [{ id: 'm1', isSeen: false }] }] };
      const transformedData = { pages: [{ content: [{ id: 'm1', isSeen: true }] }] };

      getQueryData.mockReturnValue(mockCached);
      DataUtils.transformInfinitePages.mockReturnValue(transformedData);

      chatRepository.setMessageSeen('chat1', 'm1');

      expect(DataUtils.transformInfinitePages).toHaveBeenCalledWith(
        mockCached, 'm1', DataUtils.isPageIncludesEntity, DataUtils.setEntityContentSeen
      );
      expect(setQueryData).toHaveBeenCalledWith(['chats', 'chat1', 'messages'], transformedData);
    });

    it('no-op when no cache exists', () => {
      getQueryData.mockReturnValue(undefined);

      chatRepository.setMessageSeen('chat1', 'm1');

      expect(setQueryData).not.toHaveBeenCalled();
    });
  });
});
