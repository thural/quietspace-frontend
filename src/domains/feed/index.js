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
