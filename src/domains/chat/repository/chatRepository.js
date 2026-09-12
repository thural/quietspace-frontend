import { getQueryData, setQueryData } from "@/modules/cache";
import { DataUtils } from "@/modules/utils/data";
import { DEFAULT_PAGE_SIZE } from "@/constants/params";

export class ChatRepository {
  #keys = {
    chats: ["chats"],
    byId: (chatId) => ["chats", chatId],
    messages: (chatId) => ["chats", chatId, "messages"],
  };

  getCachedChats() {
    return getQueryData(this.#keys.chats);
  }

  setChats(data) {
    setQueryData(this.#keys.chats, data);
  }

  getCachedChatById(chatId) {
    return getQueryData(this.#keys.byId(chatId));
  }

  setChatById(chatId, data) {
    setQueryData(this.#keys.byId(chatId), data);
  }

  getCachedMessages(chatId) {
    return getQueryData(this.#keys.messages(chatId));
  }

  setMessages(chatId, data) {
    setQueryData(this.#keys.messages(chatId), data);
  }

  updateChatCache(message) {
    const data = getQueryData(this.#keys.chats);
    if (data) {
      setQueryData(
        this.#keys.chats,
        data.map((chat) => {
          if (chat.id !== message.chatId) return chat;
          return { ...chat, recentMessage: message };
        })
      );
    }
  }

  updateInitChatCache(chatBody) {
    const data = getQueryData(this.#keys.chats);
    if (data) {
      setQueryData(
        this.#keys.chats,
        data.map((chat) => {
          if (chat.id === "-1") return chatBody;
          return chat;
        })
      );
    }
  }

  insertInitChatCache(chatBody) {
    const data = getQueryData(this.#keys.chats);
    if (data !== undefined) {
      setQueryData(this.#keys.chats, [...data, chatBody]);
    } else {
      setQueryData(this.#keys.chats, [chatBody]);
    }
  }

  removeChatCache(chatId) {
    const data = getQueryData(this.#keys.chats);
    if (data) {
      setQueryData(this.#keys.chats, data.filter((chat) => chat.id !== chatId));
    }
  }

  insertMessage(messageBody) {
    const chatId = messageBody.chatId;
    const queryKey = this.#keys.messages(chatId);
    const data = getQueryData(queryKey);

    if (data !== undefined) {
      const lastPageNumber = data.pages[0]?.page?.number;
      const predicate = (page) => page.page.number === lastPageNumber;
      setQueryData(queryKey, DataUtils.pushToPageContent(data, messageBody, predicate));
    } else {
      setQueryData(queryKey, DataUtils.getInitInfinitePagesObject(DEFAULT_PAGE_SIZE, [messageBody]));
    }
  }

  deleteMessage(chatId, messageId) {
    const queryKey = this.#keys.messages(chatId);
    const data = getQueryData(queryKey);
    if (data) {
      setQueryData(
        queryKey,
        DataUtils.transformInfinitePages(
          data,
          messageId,
          DataUtils.isPageIncludesEntity,
          DataUtils.filterPageContentById
        )
      );
    }
  }

  setMessageSeen(chatId, messageId) {
    const queryKey = this.#keys.messages(chatId);
    const data = getQueryData(queryKey);
    if (data) {
      setQueryData(
        queryKey,
        DataUtils.transformInfinitePages(
          data,
          messageId,
          DataUtils.isPageIncludesEntity,
          DataUtils.setEntityContentSeen
        )
      );
    }
  }
}

export const chatRepository = new ChatRepository();