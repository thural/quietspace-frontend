import { queryUsers } from "@/services/data/useUserData.js";
import { queryPosts } from "@/services/data/usePostData.js";
import { DomainErrorCode } from "@/services/types";

function createDebounce(func, wait) {
  let timeoutId = null;

  return {
    invoke(...args) {
      if (timeoutId !== null) clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        func(...args);
        timeoutId = null;
      }, wait);
    },
    cancel() {
      if (timeoutId !== null) {
        clearTimeout(timeoutId);
        timeoutId = null;
      }
    }
  };
}

export class SearchService {
  #userDebounce;
  #postDebounce;
  #userQueryList = [];
  #postQueryList = [];
  #userIsPending = false;
  #userIsError = false;
  #userError = null;
  #postIsPending = false;
  #postIsError = false;
  #postError = null;

  constructor() {
    this.#userDebounce = createDebounce((value) => {
      this.fetchUserQuery(value);
    }, 300);

    this.#postDebounce = createDebounce((value) => {
      this.fetchPostQuery(value);
    }, 300);
  }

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

  async fetchUserQuery(queryText) {
    this.#userIsPending = true;
    this.#userIsError = false;
    this.#userError = null;

    try {
      const result = await queryUsers(queryText);
      this.#userQueryList = result?.content || [];
      this.#userIsPending = false;
      return { success: true, data: this.#userQueryList };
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

  async fetchPostQuery(queryText) {
    this.#postIsPending = true;
    this.#postIsError = false;
    this.#postError = null;

    try {
      const result = await queryPosts(queryText);
      this.#postQueryList = result?.content || [];
      this.#postIsPending = false;
      return { success: true, data: this.#postQueryList };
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
  }

  updatePostQuery(query) {
    this.#postDebounce.invoke(query);
  }

  destroy() {
    this.#userDebounce.cancel();
    this.#postDebounce.cancel();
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
    updateUserQuery: () => {},
    updatePostQuery: () => {},
    destroy: () => {},
    ...overrides,
  };
}