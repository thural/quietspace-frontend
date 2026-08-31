import { describe, it, expect, jest } from '@jest/globals';

const deleteChatMessage = jest.fn();

jest.unstable_mockModule('@/services/hook/chat/messageService', () => ({
  messageService: jest.fn(() => ({
    user: { id: 'u1' },
    handleDeleteMessage: jest.fn(() => deleteChatMessage('m1')),
  })),
}));

jest.unstable_mockModule('@/services/store/zustand', () => ({
  useChatStore: { getState: jest.fn(() => ({ clientMethods: { deleteChatMessage } })) },
}));

const { MessageBoxView } = await import('@/components/chat/message/MessageBox.js');

describe('MessageBoxView EventBus wiring', () => {
  beforeEach(() => deleteChatMessage.mockClear());

  it('no longer accepts an onDelete prop', () => {
    const view = new MessageBoxView({ message: { id: 'm1', text: 'hi', senderId: 'u1' }, onDelete: jest.fn() });
    expect(view.props.onDelete).toBeUndefined();
  });

  it('deletes via messageService handleDeleteMessage when delete clicked', () => {
    const view = new MessageBoxView({ message: { id: 'm1', text: 'hi', senderId: 'u1' } });
    view.render();
    view.element.querySelector('.message-box .delete')?.click();
    view._deleteEl.click();
    expect(deleteChatMessage).toHaveBeenCalledWith('m1');
  });
});
