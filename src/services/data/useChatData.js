import { chatService } from "@/services/chat/ChatService";
import { useAuthStore } from "@/modules/store/stores.js";

export const getChats = async () => {
  const { data: authData } = useAuthStore.getState();
  const result = await chatService.getChats(authData.userId);
  return result.success ? result.data : undefined;
};

export const createChat = async (chatBody, { onSuccess, onError }) => {
  const result = await chatService.createChat(chatBody);
  if (result.success) {
    onSuccess && onSuccess(result.data);
    return result.data;
  } else {
    onError && onError(new Error(result.error));
    return undefined;
  }
};

export const getMessagesByChatId = async (chatId, pageParam = 0) => {
  const { data: isAuthenticated } = useAuthStore.getState();
  if (!isAuthenticated || !chatId) return;

  const result = await chatService.getMessagesByChatId(chatId, pageParam);
  return result.success ? result.data : undefined;
};

export const deleteChat = async (chatId, { onSuccess, onError }) => {
  if (chatId === undefined) throw new Error("chatId is undefined");

  const result = await chatService.deleteChat(chatId);
  if (result.success) {
    onSuccess && onSuccess(result.data);
    return result.data;
  } else {
    onError && onError(new Error(result.error));
    return undefined;
  }
};