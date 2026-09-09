import { WebSocketService } from "@/modules/websocket";
import { STOMP_DESTINATIONS } from "@/constants/stompPaths";
import { useChatStore, useStompStore } from "@/modules/store/stores.js";
import { getSignedUserElseThrow } from "@/api/queries/useUserQueryCache";
import chatHandler from "@/services/hook/chat/chatHandler";
import { emit, EVENT } from "@/core/EventBus";
import { parsePayload } from "@/services/workers/payloadParserService";
import { ZodError } from "zod";
import { fromZodError } from 'zod-validation-error';
import { SocketEventType } from "@/api/schemas/websocket";

const {
  handleReceivedMessage,
  handleChatException,
  handleLeftChat,
  handleOnlineUser,
  handleDeleteMessage,
  handleSeenMessage,
} = chatHandler();

const EVENT_HANDLER_REGISTRY = {
  [SocketEventType.CONNECT]: handleOnlineUser,
  [SocketEventType.DISCONNECT]: handleOnlineUser,
  [SocketEventType.DELETE_MESSAGE]: handleDeleteMessage,
  [SocketEventType.SEEN_MESSAGE]: handleSeenMessage,
  [SocketEventType.LEFT_CHAT]: handleLeftChat,
  [SocketEventType.EXCEPTION]: handleChatException,
};

const onErrorSubscribe = (message) => {
  const errorMessage = message.body;
  console.error("Received WebSocket error:", errorMessage);
  const chatEvent = {
    type: SocketEventType.EXCEPTION,
    message: errorMessage,
  };
  handleChatException(chatEvent);
};

const onSubscribe = async (message) => {
  try {
    const { parsed, results } = await parsePayload(message.body, [
      'messageResponse',
      'chatEvent',
    ]);

    if (results.messageResponse?.success) {
      return handleReceivedMessage(parsed);
    }

    if (results.chatEvent?.success) {
      const chatEvent = results.chatEvent.data;
      const handler = EVENT_HANDLER_REGISTRY[chatEvent.type];
      if (handler) return handler(chatEvent);
      throw new Error("(!) ChatEventType value is unknown");
    }

    console.error("No schema matched the incoming chat payload");
  } catch (err) {
    if (err instanceof ZodError) {
      console.error(fromZodError(err).message);
    } else {
      console.error("Caught error on processing chat event: ", err.message);
    }
  }
};

const setupChatSubscriptions = () => {
  if (!WebSocketService.isConnected) return;
  const user = getSignedUserElseThrow();
  if (!user) return;

  WebSocketService.subscribe(STOMP_DESTINATIONS.SUB_CHAT_EVENT(user.id), onSubscribe);
  WebSocketService.subscribe(STOMP_DESTINATIONS.SUB_CHAT_MESSAGE(user.id), onSubscribe);
  WebSocketService.subscribe(STOMP_DESTINATIONS.SUB_ERROR(user.id), onErrorSubscribe);

  const clientMethods = {
    sendChatMessage: sendChatMessage,
    deleteChatMessage: deleteChatMessage,
    setMessageSeen: setMessageSeen,
    joinChat: joinChat,
    leaveChat: leaveChat,
    setOnlineStatus: setOnlineStatus,
    fetchOnlineUsers: fetchOnlineUsers,
    isClientConnected: true,
  };
  useChatStore.getState().setClientMethods(clientMethods);
};

const sendChatMessage = (inputData) => {
  WebSocketService.send(STOMP_DESTINATIONS.CHAT_SEND, inputData);
  emit(EVENT.CHAT_MESSAGE, { message: inputData, sentAt: Date.now() });
  emit(EVENT.CHAT_MESSAGE_RECEIVED, { message: { ...inputData, isSelf: true }, receivedAt: Date.now() });
};

const setOnlineStatus = (status) => {
  const user = getSignedUserElseThrow();
  if (!user) return;

  const userRep = {
    email: user.email,
    firstname: "",
    lastname: "",
    statusType: status,
    username: user.username,
  };

  WebSocketService.send(STOMP_DESTINATIONS.USER_SET_STATUS, userRep);
};

const fetchOnlineUsers = () => {
  WebSocketService.send(STOMP_DESTINATIONS.USER_ONLINE_USERS, {});
};

const deleteChatMessage = (messageId) => {
  WebSocketService.send(`${STOMP_DESTINATIONS.CHAT_DELETE}/${messageId}`, messageId);
  emit(EVENT.CHAT_MESSAGE_DELETED, { messageId, isSelf: true });
};

const setMessageSeen = (messageId) => {
  WebSocketService.send(`${STOMP_DESTINATIONS.CHAT_SEEN}/${messageId}`, messageId);
};

const joinChat = (chatId) => {
  const user = getSignedUserElseThrow();
  const chatEvent = {
    type: SocketEventType.JOINED_CHAT,
    chatId,
    actorId: user?.id,
  };
  WebSocketService.send(STOMP_DESTINATIONS.CHAT_JOIN, chatEvent);
  emit(EVENT.CHAT_OPENED, { chatId, joinedAt: Date.now() });
};

const leaveChat = (chatId) => {
  const user = getSignedUserElseThrow();
  const chatEvent = {
    type: SocketEventType.LEFT_CHAT,
    chatId,
    actorId: user?.id,
  };
  WebSocketService.send(STOMP_DESTINATIONS.CHAT_LEAVE, chatEvent);
};

const setupUserStatusSubscription = () => {
  const user = getSignedUserElseThrow();
  if (!user) return;

  const { clientContext } = useStompStore.getState();
  const { subscribe, isClientConnected } = clientContext;

  if (!isClientConnected || !subscribe) return;

  const onUserPresence = (message) => {
    try {
      const userRep = JSON.parse(message.body);
      console.log("Received user presence update:", userRep);
    } catch (error) {
      console.error("Failed to parse user presence message:", error);
    }
  };

  subscribe(STOMP_DESTINATIONS.SUB_USER_PRESENCE(user.id), onUserPresence);
  fetchOnlineUsers();

  setOnlineStatus('ONLINE');
};

export const StompService = {
  setupChatSubscriptions,
  setupUserStatusSubscription,
  sendChatMessage,
  setOnlineStatus,
  fetchOnlineUsers,
  deleteChatMessage,
  setMessageSeen,
  joinChat,
  leaveChat,

  // Lifecycle
  init() {
    // Setup connection state listeners
    WebSocketService.onConnectionChange((connected) => {
      if (connected) {
        setupChatSubscriptions();
        setupUserStatusSubscription();
      }
    });
  },

  destroy() {
    // WebSocketService handles disconnect
  },
};

export default StompService;