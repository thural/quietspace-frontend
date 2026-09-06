/**
 * @typedef {Object} StompUtils
 * @property {function(string=): Object} createStompClient
 * @property {function(string|Frame, Function=): Error} handleStompError
 * @property {function(Object, Object): Promise<Frame>} openStompConnection
 * @property {function(Object, string, Object, Object=): void} sendStompMessage
 * @property {function(Object, string, Function=): Object} subscribeToDestination
 * @property {function(Object, Function=): void} disconnectStompClient
 * @property {function(Object, number=): void} setStompAutoReconnect
 * @property {function(Object=): StompUtils} createMock
 */
