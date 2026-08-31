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

jest.unstable_mockModule('@/utils/validations', () => ({
  validateIsNotUndefined: jest.fn((obj) => obj),
}));

const mockChild = () => class {
  constructor() { this.element = document.createElement('div'); }
  render() { this.element = document.createElement('div'); return this.element; }
  destroy() {}
};

jest.unstable_mockModule('@/components/chat/message/ChatHeadline', () => ({ ChatHeadlineView: mockChild() }));
jest.unstable_mockModule('@/components/chat/message/MessageInput', () => ({ MessageInputView: mockChild() }));
jest.unstable_mockModule('@/components/chat/message/MessageList', () => ({ MessageListView: mockChild() }));
jest.unstable_mockModule('@/components/chat/message/Placeholder', () => ({ PlaceholderView: mockChild() }));
jest.unstable_mockModule('@/components/shared/errors/ErrorComponent', () => ({ ErrorComponentView: mockChild() }));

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

const { chatService } = await import('@/services/hook/chat/chatService');
const { EVENT } = await import('@/core/EventBus');
const { ChatPanelView } = await import('@/components/chat/message/ChatPanel.js');

describe('ChatPanelView EventBus refresh', () => {
  beforeEach(() => {
    scopedSubs.length = 0;
    chatService.mockClear();
    window.history.pushState({}, '', '/chat/c1');
  });

  afterEach(() => {
    window.history.pushState({}, '', '/');
  });

  it('calls chatService on construction', () => {
    const panel = new ChatPanelView({});
    expect(chatService).toHaveBeenCalledTimes(1);
    panel.destroy();
  });

  it('re-renders when a matching CHAT_MESSAGE_RECEIVED fires', () => {
    const panel = new ChatPanelView({});
    panel.render();
    const initialCalls = chatService.mock.calls.length;

    const handler = scopedSubs.find(s => s.event === EVENT.CHAT_MESSAGE_RECEIVED)?.handler;
    handler({ detail: { message: { chatId: 'c1' } } });

    expect(chatService.mock.calls.length).toBeGreaterThan(initialCalls);
    panel.destroy();
  });

  it('ignores CHAT_MESSAGE_RECEIVED for a different chat', () => {
    const panel = new ChatPanelView({});
    panel.render();
    const initialCalls = chatService.mock.calls.length;

    const handler = scopedSubs.find(s => s.event === EVENT.CHAT_MESSAGE_RECEIVED)?.handler;
    handler({ detail: { message: { chatId: 'c2' } } });

    expect(chatService.mock.calls.length).toBe(initialCalls);
    panel.destroy();
  });

  it('re-renders when a matching CHAT_MESSAGE_DELETED fires', () => {
    const panel = new ChatPanelView({});
    panel.render();
    const initialCalls = chatService.mock.calls.length;

    const handler = scopedSubs.find(s => s.event === EVENT.CHAT_MESSAGE_DELETED)?.handler;
    handler({ detail: { chatId: 'c1', messageId: 'm1' } });

    expect(chatService.mock.calls.length).toBeGreaterThan(initialCalls);
    panel.destroy();
  });
});
