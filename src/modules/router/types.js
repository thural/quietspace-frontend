/**
 * @typedef {Object} Route
 * @property {string} path - Route path pattern
 * @property {Function} component - Component to render
 * @property {Array} [children] - Child routes
 * @property {boolean} [requiresAuth] - Whether route requires authentication
 */

/**
 * @typedef {Object} RouteMatch
 * @property {Route|null} route - Matched route
 * @property {Object} params - Extracted route params
 */

/**
 * @typedef {Object} RouterInstance
 * @property {function(): void} start - Start listening for navigation
 * @property {function(string): void} navigate - Navigate to a path
 * @property {function(): void} destroy - Stop listening and cleanup
 * @property {function(): RouteMatch} getCurrentRoute - Get current route info
 * @property {function(Function): void} use - Add middleware
 */

/**
 * @typedef {Object} RouterService
 * @property {function(Object): RouterInstance} createRouter - Create a router instance
 * @property {function(string): void} navigatePath - Navigate via History API + EventBus
 * @property {function(): void} goBack - Navigate back in history
 * @property {function(): void} goForward - Navigate forward in history
 * @property {function(number): void} go - Navigate n steps in history
 * @property {function(string): void} replacePath - Replace current path without adding to history
 * @property {function(): RouterService} createMock - Create mock instance
 */
