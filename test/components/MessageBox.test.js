import { describe, it, expect, jest, beforeEach } from '@jest/globals';

jest.unstable_mockModule('@/services/hook/chat/messageService', () => ({
  messageService: jest.fn(() => ({
    user: { id: 'u1' },
    handleDeleteMessage: jest.fn(() => deleteChatMessage('m1')),
  })),
}));

jest.unstable_mockModule('@/modules/store/stores.js', () => ({
  useChatStore: { getState: jest.fn(() => ({ clientMethods: { deleteChatMessage } })) },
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
  },
}));

jest.unstable_mockModule('@/components/shared/LoaderStyled', () => ({
  LoaderStyledView: class {
    constructor() { this.element = document.createElement('div'); }
    render() { return this.element; }
    destroy() {}
  },
}));

jest.unstable_mockModule('@/components/shared/errors/ErrorComponent', () => ({
  ErrorComponentView: class {
    constructor() { this.element = document.createElement('div'); }
    render() { return this.element; }
    destroy() {}
  },
}));

const deleteChatMessage = jest.fn();
const { messageService } = await import('@/services/hook/chat/messageService');
const { MessageBoxPresenter } = await import('@/components/chat/message-box/MessageBoxPresenter.js');

describe('MessageBoxPresenter', () => {
  let mockView;

  beforeEach(() => {
    mockView = {
      setLoading: jest.fn(),
      setError: jest.fn(),
      setMessageBoxData: jest.fn(),
      render: jest.fn(() => document.createElement('div')),
      destroy: jest.fn(),
    };
    messageService.mockClear();
    deleteChatMessage.mockClear();
  });

  it('calls messageService on init with comment', () => {
    const mockMessage = { id: 'm1', text: 'hi', senderId: 'u1' };
    const presenter = new MessageBoxPresenter(mockView);
    presenter.injectServices({ message: messageService });
    presenter.onInit({ message: mockMessage });

    expect(messageService).toHaveBeenCalledWith(mockMessage);
    presenter.destroy();
  });

  it('passes user and handleDeleteMessage to view', () => {
    const mockMessage = { id: 'm1', text: 'hi', senderId: 'u1' };
    const presenter = new MessageBoxPresenter(mockView);
    presenter.injectServices({ message: messageService });
    presenter.onInit({ message: mockMessage });

    expect(mockView.setLoading).toHaveBeenCalledWith(false);
    expect(mockView.setMessageBoxData).toHaveBeenCalled();
    presenter.destroy();
  });
});
