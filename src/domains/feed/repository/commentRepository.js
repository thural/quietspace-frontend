import { getQueryData, setQueryData } from "@/modules/cache";
import { DataUtils } from "@/modules/utils/data";
import { DEFAULT_PAGE_SIZE } from "@/constants/params";

export class CommentRepository {
  #keys = {
    all: ["comments"],
    byPost: (postId) => ["posts", postId, "comments"],
    byUser: (userId) => ["comments", userId],
  };

  getCachedPostComments(postId) {
    return getQueryData(this.#keys.byPost(postId));
  }

  setPostComments(postId, data) {
    setQueryData(this.#keys.byPost(postId), data);
  }

  insertComment(postId, newComment) {
    const queryKey = this.#keys.byPost(postId);
    const cached = getQueryData(queryKey);

    if (cached !== undefined) {
      const lastPageNumber = cached.pages[0]?.page?.number;
      const predicate = (page) => DataUtils.isPageMatchesByNumber(page, lastPageNumber);
      setQueryData(queryKey, DataUtils.pushToPageContent(cached, newComment, predicate));
    } else {
      setQueryData(queryKey, DataUtils.getInitInfinitePagesObject(DEFAULT_PAGE_SIZE, [newComment]));
    }
  }

  updateComment(postId, updatedComment) {
    const queryKey = this.#keys.byPost(postId);
    const cached = getQueryData(queryKey);
    if (cached) {
      setQueryData(
        queryKey,
        DataUtils.transformInfinitePages(
          cached,
          updatedComment.id,
          DataUtils.isPageIncludesEntity,
          DataUtils.updateEntityContent,
          updatedComment
        )
      );
    }
  }

  removeComment(postId, commentId) {
    const queryKey = this.#keys.byPost(postId);
    const cached = getQueryData(queryKey);
    if (cached) {
      setQueryData(
        queryKey,
        DataUtils.transformInfinitePages(
          cached,
          commentId,
          DataUtils.isPageIncludesEntity,
          DataUtils.filterPageContentById
        )
      );
    }
  }

  getCachedUserComments(userId) {
    return getQueryData(this.#keys.byUser(userId));
  }

  setUserComments(userId, data) {
    setQueryData(this.#keys.byUser(userId), data);
  }
}

export const commentRepository = new CommentRepository();