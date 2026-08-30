import { createSignal } from '@/core/Signal.js';
import { createUserSearch } from './useUserSearch.js';
import { createPostSearch } from './usePostSearch.js';

/**
 * Creates a search controller that orchestrates user and post search.
 * @returns {{ focused, userQueryList, postQueryList, handleInputChange, handleKeyDown, handleInputFocus, handleInputBlur, fetchUserQuery, fetchPostQuery, destroy }}
 */
export function createSearch() {
  const focusedSignal = createSignal(false);
  const userQuerySignal = createSignal('');
  const postQuerySignal = createSignal('');

  const userSearch = createUserSearch();
  const postSearch = createPostSearch();

  // Auto-unfocus when user results become empty
  const unsubscribe = userSearch.fetchUserQuery;

  return {
    get focused() { return focusedSignal.read(); },
    get userQueryList() { return userSearch.userQueryList; },
    get postQueryList() { return postSearch.postQueryList; },
    get fetchUserQuery() { return userSearch.fetchUserQuery; },
    get fetchPostQuery() { return postSearch.fetchPostQuery; },

    handleInputChange(event) {
      event.preventDefault();
      event.stopPropagation();
      const value = event.target.value.trim();
      userQuerySignal.write(value);
      focusedSignal.write(!!value);
      userSearch.update(value);
    },

    handleKeyDown(event) {
      if (event.key === 'Escape') {
        focusedSignal.write(false);
      }

      const input = event.target;
      if (!input || !input.value.length) return;

      if (event.key === 'Enter') {
        const value = input.value.trim();
        postQuerySignal.write(value);
        postSearch.update(value);
      }
    },

    handleInputFocus(event) {
      event.preventDefault();
      event.stopPropagation();
      if (event.target.value.length) focusedSignal.write(true);
    },

    handleInputBlur(event) {
      // no-op (matches original behavior)
    },

    destroy() {
      userSearch.destroy();
      postSearch.destroy();
    }
  };
}

export default createSearch;
