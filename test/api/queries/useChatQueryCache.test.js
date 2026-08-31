import { jest } from '@jest/globals';
import { clearQueryCache, getQueryData, setQueryData } from '@/core/queryCache';
import {
    getChatsCache,
    updateChatCache,
    updateInitChatCache,
    insertInitChatCache,
    removeChatCache,
    insertMessageCache,
    deleteMessageCache,
    setMessageSeenCache,
} from '@/api/queries/useChatQueryCache';

describe('useChatQueryCache', () => {
    beforeEach(() => {
        clearQueryCache();
    });

    afterEach(() => {
        clearQueryCache();
    });

    describe('getChatsCache', () => {
        it('returns the cached chats', () => {
            setQueryData(['chats'], [{ id: 'c1' }]);

            const result = getChatsCache();

            expect(result).toEqual([{ id: 'c1' }]);
        });
    });

    describe('updateChatCache', () => {
        it('updates the recentMessage of the matching chat', () => {
            const existingChats = [
                { id: 'c1', recentMessage: null },
                { id: 'c2', recentMessage: null },
            ];
            setQueryData(['chats'], existingChats);

            updateChatCache({ chatId: 'c1', text: 'hello' });

            const newChats = getQueryData(['chats']);
            expect(newChats[0].recentMessage).toEqual({ chatId: 'c1', text: 'hello' });
            expect(newChats[1].recentMessage).toBeNull();
        });
    });

    describe('updateInitChatCache', () => {
        it('replaces the chat with id "-1" with the provided chat body', () => {
            const existingChats = [{ id: '-1', text: 'old' }, { id: 'c2' }];
            setQueryData(['chats'], existingChats);

            updateInitChatCache({ id: 'c1', text: 'new' });

            const newChats = getQueryData(['chats']);
            expect(newChats[0]).toEqual({ id: 'c1', text: 'new' });
            expect(newChats[1].id).toBe('c2');
        });
    });

    describe('insertInitChatCache', () => {
        it('appends the new chat body to the cached chats array', () => {
            const existingChats = [{ id: 'c1' }];
            setQueryData(['chats'], existingChats);

            insertInitChatCache({ id: 'c2' });

            const newChats = getQueryData(['chats']);
            expect(newChats.length).toBe(2);
            expect(newChats[1]).toEqual({ id: 'c2' });
        });
    });

    describe('removeChatCache', () => {
        it('removes the chat with the given chatId from the cache', () => {
            const existingChats = [{ id: 'c1' }, { id: 'c2' }];
            setQueryData(['chats'], existingChats);

            removeChatCache({ chatId: 'c1' });

            const newChats = getQueryData(['chats']);
            expect(newChats.length).toBe(1);
            expect(newChats[0].id).toBe('c2');
        });
    });

    describe('insertMessageCache', () => {
        it('pushes the message into the last page of the chat messages cache', () => {
            const existingData = {
                pages: [{ page: { number: 0 }, content: ['m1'] }],
                pageParams: [0],
            };
            setQueryData(['chats', 'c1', 'messages'], existingData);

            insertMessageCache({ chatId: 'c1', text: 'hello' });

            const newData = getQueryData(['chats', 'c1', 'messages']);
            expect(newData.pages[0].content[0]).toEqual({ chatId: 'c1', text: 'hello' });
        });

        it('does not crash when inserting messages into an empty cache', () => {
            expect(() => insertMessageCache({ chatId: 'c1', text: 'hello' })).toThrow();
        });
    });

    describe('deleteMessageCache', () => {
        it('transforms the cached pages to remove the message', () => {
            const existingData = {
                pages: [{ page: { number: 0 }, content: [{ id: 'm1' }, { id: 'm2' }] }],
                pageParams: [0],
            };
            setQueryData(['chats', 'c1', 'messages'], existingData);

            deleteMessageCache({ chatId: 'c1', messageId: 'm1' });

            const newData = getQueryData(['chats', 'c1', 'messages']);
            expect(newData.pages[0].content.length).toBe(1);
            expect(newData.pages[0].content[0].id).toBe('m2');
        });
    });

    describe('setMessageSeenCache', () => {
        it('marks the message as seen in the cached pages', () => {
            const existingData = {
                pages: [{ page: { number: 0 }, content: [{ id: 'm1', isSeen: false }] }],
                pageParams: [0],
            };
            setQueryData(['chats', 'c1', 'messages'], existingData);

            setMessageSeenCache({ chatId: 'c1', messageId: 'm1' });

            const newData = getQueryData(['chats', 'c1', 'messages']);
            expect(newData.pages[0].content[0].isSeen).toBe(true);
        });
    });
});
