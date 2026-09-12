import { getQueryData, setQueryData } from "@/modules/cache";
import { DataUtils } from "@/modules/utils/data";
import { DEFAULT_PAGE_SIZE } from "@/constants/params";

export class PostRepository {
  #keys = {
    feed: ["posts"],
    byUser: (userId) => ["posts", userId],
    byId: (postId) => ["posts", postId],
    saved: ["posts", "saved"],
    replied: ["posts", "replied"],
  };

  getCachedFeed() {
    return getQueryData(this.#keys.feed);
  }

  setFeed(data) {
    setQueryData(this.#keys.feed, data);
  }

  getCachedUserPosts(userId) {
    return getQueryData(this.#keys.byUser(userId));
  }

  setUserPosts(userId, data) {
    setQueryData(this.#keys.byUser(userId), data);
  }

  getCachedPostById(postId) {
    return getQueryData(this.#keys.byId(postId));
  }

  setPostById(postId, data) {
    setQueryData(this.#keys.byId(postId), data);
  }

  getCachedSavedPosts() {
    return getQueryData(this.#keys.saved);
  }

  setSavedPosts(data) {
    setQueryData(this.#keys.saved, data);
  }

  getCachedRepliedPosts() {
    return getQueryData(this.#keys.replied);
  }

  setRepliedPosts(data) {
    setQueryData(this.#keys.replied, data);
  }

  insertPost(post, queryKeys) {
    const key = queryKeys ?? this.#keys.feed;
    const data = getQueryData(key);

    if (data !== undefined) {
      const lastPageNumber = data.pages[0]?.page?.number;
      const predicate = (page) => DataUtils.isPageMatchesByNumber(page, lastPageNumber);
      setQueryData(key, DataUtils.pushToPageContent(data, post, predicate));
    } else {
      setQueryData(key, DataUtils.getInitInfinitePagesObject(DEFAULT_PAGE_SIZE, [post]));
    }
  }

  updatePost(post, queryKeys) {
    const key = queryKeys ?? this.#keys.feed;
    const data = getQueryData(key);
    if (data) {
      setQueryData(
        key,
        DataUtils.transformInfinitePages(
          data,
          post.id,
          DataUtils.isPageIncludesEntity,
          DataUtils.updateEntityContent,
          post
        )
      );
    }
  }

  removePost(postId, queryKeys) {
    const key = queryKeys ?? this.#keys.feed;
    const data = getQueryData(key);
    if (data) {
      setQueryData(
        key,
        DataUtils.transformInfinitePages(
          data,
          postId,
          DataUtils.isPageIncludesEntity,
          DataUtils.filterPageContentById
        )
      );
    }
  }
}

// Shared cache key builders for cross-repo invalidation
export const postCacheKeys = {
  feed: ["posts"],
  byUser: (userId) => ["posts", userId],
  byId: (postId) => ["posts", postId],
  saved: ["posts", "saved"],
  replied: ["posts", "replied"],
};

export const postRepository = new PostRepository();