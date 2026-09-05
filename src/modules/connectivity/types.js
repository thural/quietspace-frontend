/**
 * @typedef {'online'|'offline'|'unknown'} ConnectionStatus
 */

/**
 * @typedef {Object} ConnectivityService
 * @property {function(): boolean} isOnline - Check if browser is online
 * @property {function(): ConnectionStatus} getStatus - Get connection status
 * @property {function(function): function} onChange - Subscribe to status changes
 * @property {function(): Promise<boolean>} check - Actively check connectivity
 * @property {function(): ConnectivityService} createMock - Create mock instance
 */
