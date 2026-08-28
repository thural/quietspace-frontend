/**
 * @typedef {Object} ViewState
 * @property {boolean} overlay
 * @property {boolean} createPost
 * @property {boolean} editPost
 * @property {boolean} followings
 * @property {boolean} followers
 */

/**
 * @typedef {Object} ViewStoreProps
 * @property {ViewState} data
 * @property {function(ViewState, Partial<ViewState>): void} setViewData
 */

/**
 * @typedef {Object} ChatState
 * @property {null|string} activeChatId
 * @property {Record<string, string>} messageInput
 */