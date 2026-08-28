/**
 * @typedef {Object} ExtendedClient
 * @property {number} [reconnect_delay]
 * @property {function} [connect]
 * @property {function} [disconnect]
 * @property {function} [subscribe]
 * @property {function} [unsubscribe]
 * @property {function} [send]
 */

/**
 * @typedef {Object} UseStompClientReturn
 * @property {ExtendedClient|null} stompClient
 * @property {boolean} isClientConnected
 * @property {boolean} isConnecting
 * @property {boolean} isError
 * @property {Error|null} error
 * @property {function(string, SubscribeCallback): void} subscribe
 * @property {function(string): void} unSubscribe
 * @property {function(string, any, StompHeaders): void} sendMessage
 * @property {function(): void} disconnect
 * @property {function(string, ResId): void} subscribeWithId
 * @property {function(number): void} setAutoReconnect
 */

/**
 * @typedef {Object} StompStore
 * @property {Partial<UseStompClientReturn>} clientContext
 * @property {function(Partial<UseStompClientReturn>): void} setClientContext
 * @property {function(): void} resetClientContext
 */