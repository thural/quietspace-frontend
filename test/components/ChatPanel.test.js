import { describe, it, expect, jest, beforeEach, afterEach } from '@jest/globals';

const scopedSubs = [];

jest.unstable_mockModule('@/services/hook/chat/chatService', () => ({
  chatService: jest.fn(() => ({
    chats: { data: [{ id: 'c1' }] },
    signedUserId: 'u1',
    recipientId: 'u2',
    recipientName: 'bob',
    messageList: [],
    messageCount: 0,
    isError: false,
    isLoading: false,
    hasNextPage: false,
    isFetchingNextPage: false,
    fetchNextPage: jest.fn(),
    handeSendMessage: jest.fn(),
    handleDeleteChat: jest.fn(),
    isInputEnabled: true,
  })),
}));

jest.unstable_mockModule('@/modules/validation', () => ({
  validateIsNotUndefined: jest.fn((obj) => obj),
}));

jest.unstable_mockModule('@/core/EventBus', () => ({
  on: jest.fn(),
  emit: jest.fn(),
  EVENT: {
    CHAT_MESSAGE_RECEIVED: 'app:chat:message:received',
    CHAT_MESSAGE_DELETED: 'app:chat:message:deleted',
  },
  createScopedEmitter: () => ({
    on: (event, handler) => { scopedSubs.push({ event, handler }); return jest.fn(); },
    destroy: jest.fn(),
  }),
}));

jest.unstable_mockModule('@/core/BasePresenter', () => ({
  BasePresenter: class BasePresenter {
    constructor(view, _options = {}) {
      this.view = view;
      this.services = {};
      this.state = {};
      this.disposers = [];
    }
    injectServices(services) { this.services = { ...this.services, ...services }; }
    setState(partialState) {
      const prevState = { ...this.state };
      Object.assign(this.state, partialState);
      this.onStateChange(prevState, this.state);
    }
    onStateChange(_prevState, _nextState) {}
    autoDispose(cleanupFn) { this.disposers.push(cleanupFn); }
    destroy() { this.disposers.forEach(fn => fn()); this.disposers = []; }
  }
}));

const { chatService } = await import('@/services/hook/chat/chatService');
const { EVENT } = await import('@/core/EventBus');
const { ChatPanelPresenter } = await import('@/components/chat/chat-panel/ChatPanelPresenter.js');

describe('ChatPanelPresenter EventBus refresh', () => {
  let mockView;

  beforeEach(() => {
    scopedSubs.length = 0;
    chatService.mockClear();
    window.history.pushState({}, '', '/chat/c1');
    mockView = {
      setData: jest.fn(),
      setError: jest.fn(),
      setChatId: jest.fn(),
      setText: jest.fn(),
      refresh: jest.fn(),
      render: jest.fn(() => document.createElement('div')),
      destroy: jest.fn(),
    };
  });

  afterEach(() => {
    window.history.pushState({}, '', '/');
  });

  it('calls chatService on initialization', () => {
    const presenter = new ChatPanelPresenter(mockView);
    presenter.injectServices({ chat: chatService, validation: { validateRequired: jest.fn(() => ({ valid: true })) } });
    presenter.onInit({ chatId: 'c1' });
    expect(chatService).toHaveBeenCalledWith('c1');
    presenter.destroy();
  });

  it('re-renders when a matching CHAT_MESSAGE_RECEIVED fires', () => {
    const presenter = new ChatPanelPresenter(mockView);
    presenter.injectServices({ chat: chatService, validation: { validateRequired: jest.fn(() => ({ valid: true })) } });
    presenter.onInit({ chatId: 'c1' });
    const initialCalls = chatService.mock.calls.length;

    const handler = scopedSubs.find(s => s.event === EVENT.CHAT_MESSAGE_RECEIVED)?.handler;
    handler({ detail: { message: { chatId: 'c1' } } });

    expect(chatService.mock.calls.length).toBeGreaterThan(initialCalls);
    presenter.destroy();
  });

  it('ignores CHAT_MESSAGE_RECEIVED for a different chat', () => {
    const presenter = new ChatPanelPresenter(mockView);
    presenter.injectServices({ chat: chatService, validation: { validateRequired: jest.fn(() => ({ valid: true })) } });
    presenter.onInit({ chatId: 'c1' });
    const initialCalls = chatService.mock.calls.length;

    const handler = scopedSubs.find(s => s.event === EVENT.CHAT_MESSAGE_RECEIVED)?.handler;
    handler({ detail: { message: { chatId: 'c2' } } });

    expect(chatService.mock.calls.length).toBe(initialCalls);
    presenter.destroy();
  });

  it('re-renders when a matching CHAT_MESSAGE_DELETED fires', () => {
    const presenter = new ChatPanelPresenter(mockView);
    presenter.injectServices({ chat: chatService, validation: { validateRequired: jest.fn(() => ({ valid: true })) } });
    presenter.onInit({ chatId: 'c1' });
    const initialCalls = chatService.mock.calls.length;

    const handler = scopedSubs.find(s => s.event === EVENT.CHAT_MESSAGE_DELETED)?.handler;
    handler({ detail: { chatId: 'c1', messageId: 'm1' } });

    expect(chatService.mock.calls.length).toBeGreaterThan(initialCalls);
    presenter.destroy();
  });
});
