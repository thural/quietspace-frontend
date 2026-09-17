import { DomainErrorCode } from "@error-module/domainErrorCode.js";
import { createDebounce } from "@/modules/utils/index.js";

export class SearchService {
  #userDebounce;
  #postDebounce;
  #userService;
  #postService;
  #userQueryList = [];
  #postQueryList = [];
  #userIsPending = false;
  #userIsError = false;
  #userError = null;
  #postIsPending = false;
  #postIsError = false;
  #postError = null;
  #abortController;

  constructor(userService = null, postService = null) {
    this.#userService = userService;
    this.#postService = postService;
    this.#userDebounce = createDebounce((value) => {
      this.fetchUserQuery(value);
    }, 300);

    this.#postDebounce = createDebounce((value) => {
      this.fetchPostQuery(value);
    }, 300);

    this.#abortController = new AbortController();
    this.signal = this.#abortController.signal;
  }

  setUserService(userService) {
    this.#userService = userService;
  }

  setPostService(postService) {
    this.#postService = postService;
  }

  getUserService() {
    return this.#userService;
  }

  getPostService() {
    return this.#postService;
  }

  // Raw getters - intentional selector exemption (documented)
  // These return raw state for UI binding; use fetch* methods for normalized results
  get userQueryList() {
    return this.#userQueryList;
  }

  get userIsPending() {
    return this.#userIsPending;
  }

  get userIsError() {
    return this.#userIsError;
  }

  get userError() {
    return this.#userError;
  }

  get postQueryList() {
    return this.#postQueryList;
  }

  get postIsPending() {
    return this.#postIsPending;
  }

  get postIsError() {
    return this.#postIsError;
  }

  get postError() {
    return this.#postError;
  }

  async fetchUserQuery(queryText, { signal } = {}) {
    this.#userIsPending = true;
    this.#userIsError = false;
    this.#userError = null;

    try {
      const result = await this.#userService.queryUsers(queryText, { signal: signal || this.signal });
      if (result.success) {
        this.#userQueryList = result.data?.content || [];
        this.#userIsPending = false;
        return { success: true, data: this.#userQueryList };
      } else {
        this.#userIsError = true;
        this.#userError = new Error(result.error);
        this.#userIsPending = false;
        return {
          success: false,
          error: result.error,
          code: result.code || DomainErrorCode.NETWORK_ERROR,
        };
      }
    } catch (err) {
      this.#userIsError = true;
      this.#userError = err;
      this.#userIsPending = false;
      return {
        success: false,
        error: err.message,
        code: DomainErrorCode.NETWORK_ERROR,
      };
    }
  }

  async fetchPostQuery(queryText, { signal } = {}) {
    this.#postIsPending = true;
    this.#postIsError = false;
    this.#postError = null;

    try {
      const result = await this.#postService.queryPosts(queryText, { signal: signal || this.signal });
      if (result.success) {
        this.#postQueryList = result.data?.content || [];
        this.#postIsPending = false;
        return { success: true, data: this.#postQueryList };
      } else {
        this.#postIsError = true;
        this.#postError = new Error(result.error);
        this.#postIsPending = false;
        return {
          success: false,
          error: result.error,
          code: result.code || DomainErrorCode.NETWORK_ERROR,
        };
      }
    } catch (err) {
      this.#postIsError = true;
      this.#postError = err;
      this.#postIsPending = false;
      return {
        success: false,
        error: err.message,
        code: DomainErrorCode.NETWORK_ERROR,
      };
    }
  }

  updateUserQuery(query) {
    this.#userDebounce.invoke(query);
    return { success: true, data: undefined };
  }

  updatePostQuery(query) {
    this.#postDebounce.invoke(query);
    return { success: true, data: undefined };
  }

  abort() {
    this.#abortController.abort();
    this.#abortController = new AbortController();
    this.signal = this.#abortController.signal;
    this.#userDebounce.cancel();
    this.#postDebounce.cancel();
  }

  destroy() {
    this.abort();
  }
}

export const searchService = new SearchService();

export function createMockSearchService(overrides = {}) {
  return {
    get userQueryList() { return []; },
    get userIsPending() { return false; },
    get userIsError() { return false; },
    get userError() { return null; },
    get postQueryList() { return []; },
    get postIsPending() { return false; },
    get postIsError() { return false; },
    get postError() { return null; },
    fetchUserQuery: async () => ({ success: true, data: [] }),
    fetchPostQuery: async () => ({ success: true, data: [] }),
    updateUserQuery: () => ({ success: true, data: undefined }),
    updatePostQuery: () => ({ success: true, data: undefined }),
    destroy: () => {},
    ...overrides,
  };
}