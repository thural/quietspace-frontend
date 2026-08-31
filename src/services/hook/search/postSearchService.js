import { createSignal } from '@/core/Signal.js';
import { queryPosts } from '@/services/data/usePostData.js';
import { createDebounce } from './debounceService.js';

/**
 * Creates a post search controller with debounced querying.
 * @returns {{ postQueryList: Array, fetchPostQuery: Object, update: Function, destroy: Function }}
 */
export function createPostSearch() {
  const postListSignal = createSignal([]);
  const prevQuerySignal = createSignal('');
  const isPendingSignal = createSignal(false);
  const isErrorSignal = createSignal(false);
  const errorSignal = createSignal(null);

  const fetchPostQuery = {
    get isPending() { return isPendingSignal.read(); },
    get isError() { return isErrorSignal.read(); },
    get error() { return errorSignal.read(); },
    mutate(value) {
      isPendingSignal.write(true);
      isErrorSignal.write(false);
      errorSignal.write(null);
      queryPosts(value, (result) => {
        postListSignal.write(result);
        isPendingSignal.write(false);
      }).catch((err) => {
        isErrorSignal.write(true);
        errorSignal.write(err);
        isPendingSignal.write(false);
      });
    }
  };

  const debouncedFetch = createDebounce((value) => {
    const prevQuery = prevQuerySignal.read();
    if (value && value !== prevQuery) {
      fetchPostQuery.mutate(value);
      prevQuerySignal.write(value);
    } else if (!value) {
      postListSignal.write([]);
    }
  }, 300);

  return {
    get postQueryList() { return postListSignal.read(); },
    get fetchPostQuery() { return fetchPostQuery; },
    update(query) {
      debouncedFetch.invoke(query);
    },
    destroy() {
      debouncedFetch.cancel();
    }
  };
}

export default createPostSearch;
