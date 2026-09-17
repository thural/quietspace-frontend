import { FeedService, feedService } from './services/FeedService.js';
import { PostService, postService } from './services/PostService.js';
import { ReactionService, reactionService } from './services/ReactionService.js';
import { PollService, pollService } from './services/PollService.js';
import { RepostService, repostService } from './services/RepostService.js';
import { CommentFormService, commentFormService } from './services/CommentFormService.js';
import { CreateCommentFormService, createCommentFormService } from './services/CreateCommentFormService.js';
import { CreatePostFormService, createPostFormService } from './services/CreatePostFormService.js';
import { CreateRepostFormService, createRepostFormService } from './services/CreateRepostFormService.js';
import { EditCommentFormService, editCommentFormService } from './services/EditCommentFormService.js';
import { EditPostFormService, editPostFormService } from './services/EditPostFormService.js';
import { ReplyFormService, replyFormService } from './services/ReplyFormService.js';
import { CommentService, commentService } from './services/CommentService.js';
import { useFeedStore } from './stores/useFeedStore.js';
import { postRepository } from './repository/postRepository.js';
import { reactionRepository } from './repository/reactionRepository.js';
import { commentRepository } from './repository/commentRepository.js';
import { EVENT, onTyped, emitTyped } from '@/core/EventBus.js';

/** @typedef {Object} FeedPostCreatedPayload
 *  @property {string} postId
 *  @property {string} authorId
 *  @property {boolean} isOptimistic
 */

/** @typedef {Object} FeedPostUpdatedPayload
 *  @property {string} postId
 *  @property {string} authorId
 */

/** @typedef {Object} FeedPostDeletedPayload
 *  @property {string} postId
 *  @property {string} authorId
 */

/** @typedef {Object} FeedPostLikedPayload
 *  @property {string} postId
 *  @property {string} userId
 */

/** @typedef {Object} FeedPostRepostedPayload
 *  @property {string} postId
 *  @property {string} userId
 */

/** @typedef {Object} FeedCommentCreatedPayload
 *  @property {string} commentId
 *  @property {string} postId
 *  @property {string} authorId
 */

/** @typedef {Object} FeedCommentDeletedPayload
 *  @property {string} commentId
 *  @property {string} postId
 */

/** @typedef {Object} FeedReactionAddedPayload
 *  @property {string} postId
 *  @property {string} reactionType
 *  @property {string} userId
 */

/** @typedef {Object} FeedReactionRemovedPayload
 *  @property {string} postId
 *  @property {string} reactionType
 *  @property {string} userId
 */

/** @typedef {Object} FeedRepostCreatedPayload
 *  @property {string} repostId
 *  @property {string} postId
 *  @property {string} userId
 */

// Domain Event Dictionary
export const FEED_EVENTS = Object.freeze({
  POST_CREATED: 'feed:post:created',
  POST_UPDATED: 'feed:post:updated',
  POST_DELETED: 'feed:post:deleted',
  POST_LIKED: 'feed:post:liked',
  POST_REPOSTED: 'feed:post:reposted',
  COMMENT_CREATED: 'feed:comment:created',
  COMMENT_DELETED: 'feed:comment:deleted',
  REACTION_ADDED: 'feed:reaction:added',
  REACTION_REMOVED: 'feed:reaction:removed',
  REPOST_CREATED: 'feed:repost:created',
});

export const FEED_EVENT_PAYLOADS = Object.freeze({
  [FEED_EVENTS.POST_CREATED]: /** @type {FeedPostCreatedPayload} */ ({}),
  [FEED_EVENTS.POST_UPDATED]: /** @type {FeedPostUpdatedPayload} */ ({}),
  [FEED_EVENTS.POST_DELETED]: /** @type {FeedPostDeletedPayload} */ ({}),
  [FEED_EVENTS.POST_LIKED]: /** @type {FeedPostLikedPayload} */ ({}),
  [FEED_EVENTS.POST_REPOSTED]: /** @type {FeedPostRepostedPayload} */ ({}),
  [FEED_EVENTS.COMMENT_CREATED]: /** @type {FeedCommentCreatedPayload} */ ({}),
  [FEED_EVENTS.COMMENT_DELETED]: /** @type {FeedCommentDeletedPayload} */ ({}),
  [FEED_EVENTS.REACTION_ADDED]: /** @type {FeedReactionAddedPayload} */ ({}),
  [FEED_EVENTS.REACTION_REMOVED]: /** @type {FeedReactionRemovedPayload} */ ({}),
  [FEED_EVENTS.REPOST_CREATED]: /** @type {FeedRepostCreatedPayload} */ ({}),
});

// Typed emit/subscribe helpers
export function emitFeed(eventName, payload) { return emitTyped(eventName, payload); }
export function onFeed(eventName, handler) { return onTyped(eventName, handler); }

/** @type {import('@/core/events/DomainEvents').DomainModule} */
export const feedDomainModule = {
  /** Initialize: register all domain services in ServiceRegistry */
  init(registry) {
    registerFeedServices(registry);
  },

  /** Mount: hydrate feed caches, start polling if needed */
  async mount(registry) {
    const connectivity = registry.get('connectivity');

    // Subscribe to cross-domain invalidation events
    reactionRepository.mount();

    if (connectivity?.isOnline?.()) {
      // Hydrate feed caches from persistence
      await postRepository.hydrateFromPersistence?.();
      await reactionRepository.hydrateFromPersistence?.();
    }
  },

  /** Unmount: clear ephemeral caches, stop polling, abort L2 services */
  async unmount(registry) {
    reactionRepository.unmount();
    await postRepository.clearEphemeralCache?.();
    await reactionRepository.clearEphemeralCache?.();
    await commentRepository.clearEphemeralCache?.();
    
    // Abort L2 services
    const services = registry.getAll();
    [services.feed, services.post, services.reaction, services.poll, services.repost, services.comment, services.commentForm, services.createCommentForm, services.createPostForm, services.createRepostForm, services.editCommentForm, services.editPostForm, services.createRepostForm, services.editCommentForm, services.replyForm].forEach(s => s?.abort?.());
  },

  /** Reset: full cleanup for sign-out (unmount + clear stores) */
  async reset(registry) {
    await this.unmount(registry);
    useFeedStore.getState().reset();
  },
};

export default feedDomainModule;

export { FeedService, feedService };
export { PostService, postService };
export { ReactionService, reactionService };
export { PollService, pollService };
export { RepostService, repostService };
export { CommentFormService, commentFormService };
export { CreateCommentFormService, createCommentFormService };
export { CreatePostFormService, createPostFormService };
export { CreateRepostFormService, createRepostFormService };
export { EditCommentFormService, editCommentFormService };
export { EditPostFormService, editPostFormService };
export { ReplyFormService, replyFormService };
export { CommentService, commentService };
export { useFeedStore };
export { postRepository, reactionRepository, commentRepository };

export function registerFeedServices(registry) {
  registry.register('feed', feedService);
  registry.register('post', postService);
  registry.register('reaction', reactionService);
  registry.register('poll', pollService);
  registry.register('repost', repostService);
  registry.register('createPostForm', createPostFormService);
  registry.register('editPostForm', editPostFormService);
  registry.register('createCommentForm', createCommentFormService);
  registry.register('editCommentForm', editCommentFormService);
  registry.register('createRepostForm', createRepostFormService);
  registry.register('replyForm', replyFormService);
  registry.register('comment', commentService);
  registry.register('commentForm', commentFormService);
}