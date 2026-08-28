/**
 * @typedef {ResId|null} ActiveChatId
 */

/**
 * @typedef {Object} ChatClientMethods
 * @property {function(MessageRequest): void} sendChatMessage
 * @property {function(ResId): void} deleteChatMessage
 * @property {function(ResId): void} setMessageSeen
 * @property {boolean|undefined} isClientConnected
 */

/**
 * @typedef {Object} ChatStoreProps
 * @property {{ activeChatId: ActiveChatId, messageInput: Record<string, string> }} data
 * @property {ChatClientMethods} clientMethods
 * @property {boolean} isLoading
 * @property {boolean} isError
 * @property {Error|null} error
 * @property {function(ActiveChatId): void} setActiveChatId
 * @property {function(Record<string, string>): void} setMessageInput
 * @property {function(ChatClientMethods): void} setClientMethods
 * @property {function(boolean): void} setIsLoading
 * @property {function(boolean): void} setIsError
 * @property {function(Error): void} setError
 */