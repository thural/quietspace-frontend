import { DEFAULT_PAGE_SIZE } from "@/constants/params";
import {DataUtils} from "@/modules/utils/data";
import { getQueryData, setQueryData } from "@/core/queryCache";

const { getInitInfinitePagesObject } = DataUtils;


export const getChatsCache = () => {
    return getQueryData(['chats']);
}

export const updateChatCache = (message) => {
    const oldData = getQueryData(['chats']);
    setQueryData(['chats'], oldData.map(chat => {
        if (chat.id !== message.chatId) return chat;
        chat.recentMessage = message;
        return chat;
    }));
}

export const updateInitChatCache = (chatBody) => {
    const oldData = getQueryData(['chats']);
    setQueryData(['chats'], oldData.map(chat => {
        if (chat.id === "-1") return chatBody;
        else return chat;
    }));
}

export const insertInitChatCache = (chatBody) => {
    const oldData = getQueryData(['chats']);
    setQueryData(['chats'], [...oldData, chatBody]);
}

export const removeChatCache = (chatEvent) => {
    const chatId = chatEvent.chatId;
    const oldData = getQueryData(['chats']);
    setQueryData(['chats'], oldData.filter(chat => chat.id !== chatId));
}

export const insertMessageCache = (messageBody) => {
    const chatId = messageBody.chatId;
    const data = getQueryData(["chats", chatId, 'messages']);
    const lastPageNumber = data.pages[0]?.page.number;
    const predicate = (page) => page.page.number === lastPageNumber;
    if (data !== undefined) setQueryData(["chats", chatId, 'messages'], DataUtils.pushToPageContent(data, messageBody, predicate));
    else setQueryData(["chats", chatId, 'messages'], getInitInfinitePagesObject(DEFAULT_PAGE_SIZE, [messageBody]));
}

export const deleteMessageCache = (chatEvent) => {
    const chatId = chatEvent.chatId;
    const oldData = getQueryData(["chats", chatId, 'messages']);
    setQueryData(["chats", chatId, 'messages'], DataUtils.transformInfinetePages(oldData, chatEvent.messageId, DataUtils.isPageIncludesEntity, DataUtils.filterPageContentById));
}

export const setMessageSeenCache = (chatEvent) => {
    const { messageId, chatId } = chatEvent;
    const data = getQueryData(["chats", chatId, 'messages']);
    setQueryData(["chats", chatId, 'messages'], DataUtils.transformInfinetePages(data, messageId, DataUtils.isPageIncludesEntity, DataUtils.setEntityContentSeen));
}
