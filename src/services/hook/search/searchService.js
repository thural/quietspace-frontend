import { createSignal } from '@/core/Signal.js';
import { createUserSearch } from './userSearchService.js';
import { createPostSearch } from './postSearchService.js';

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

  return {
    get focused() { return focusedSignal.read(); },
    get userQueryList() { return userSearch.userQueryList; },
    get postQueryList() { return postSearch.postQueryList; },
    get fetchUserQuery() { return userSearch.fetchUserQuery; },
    get fetchPostQuery() { return postSearch.fetchPostQuery; },

    handleInputChange(value) {
      userQuerySignal.write(value);
      focusedSignal.write(!!value);
      userSearch.update(value);
    },

    handleKeyDown(key, value) {
      if (key === 'Escape') {
        focusedSignal.write(false);
      }

      if (!value || !value.length) return;

      if (key === 'Enter') {
        const trimmed = value.trim();
        postQuerySignal.write(trimmed);
        postSearch.update(trimmed);
      }
    },

    handleInputFocus(value) {
      if (value && value.length) focusedSignal.write(true);
    },

    handleInputBlur() {
      // no-op (matches original behavior)
    },

    destroy() {
      userSearch.destroy();
      postSearch.destroy();
    }
  };
}

export default createSearch;
