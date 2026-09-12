import { getQueryData, setQueryData, invalidateQueries } from "@/modules/cache";
import { DataUtils } from "@/modules/utils/data";
import { DEFAULT_PAGE_SIZE } from "@/constants/params";

export class UserRepository {
  #keys = {
    current: ["user"],
    byId: (userId) => ["users", userId],
    followers: (userId) => ["followers", { id: userId }],
    followings: (userId) => ["followings", { id: userId }],
    posts: (userId) => ["posts", userId],
    repliedPosts: (userId) => ["posts", userId, "replied"],
    savedPosts: (userId) => ["posts", userId, "saved"],
  };

  getCachedCurrentUser() {
    return getQueryData(this.#keys.current);
  }

  setCurrentUser(data) {
    setQueryData(this.#keys.current, data);
  }

  getCachedUserById(userId) {
    return getQueryData(this.#keys.byId(userId));
  }

  setUserById(userId, data) {
    setQueryData(this.#keys.byId(userId), data);
  }

  getCachedFollowers(userId) {
    return getQueryData(this.#keys.followers(userId));
  }

  setFollowers(userId, data) {
    setQueryData(this.#keys.followers(userId), data);
  }

  getCachedFollowings(userId) {
    return getQueryData(this.#keys.followings(userId));
  }

  setFollowings(userId, data) {
    setQueryData(this.#keys.followings(userId), data);
  }

  getCachedUserPosts(userId) {
    return getQueryData(this.#keys.posts(userId));
  }

  setUserPosts(userId, data) {
    setQueryData(this.#keys.posts(userId), data);
  }

  getCachedRepliedPosts(userId) {
    return getQueryData(this.#keys.repliedPosts(userId));
  }

  setRepliedPosts(userId, data) {
    setQueryData(this.#keys.repliedPosts(userId), data);
  }

  getCachedSavedPosts(userId) {
    return getQueryData(this.#keys.savedPosts(userId));
  }

  setSavedPosts(userId, data) {
    setQueryData(this.#keys.savedPosts(userId), data);
  }

  // Invalidation helpers using repo's own key shapes
  invalidateCurrentUser() {
    invalidateQueries(this.#keys.current);
  }

  invalidateFollowersCache(userId) {
    invalidateQueries(this.#keys.followers(userId));
  }

  invalidateFollowingsCache(userId) {
    invalidateQueries(this.#keys.followings(userId));
  }

  invalidateUserPostsCache(userId) {
    invalidateQueries(this.#keys.posts(userId));
  }
}

export const userRepository = new UserRepository();