import { FeedService } from './services/FeedService.js';
import { PostService } from './services/PostService.js';
import { ReactionService } from './services/ReactionService.js';
import { PollService } from './services/PollService.js';
import { RepostService } from './services/RepostService.js';
import { CommentFormService } from './services/CommentFormService.js';
import { CreateCommentFormService } from './services/CreateCommentFormService.js';
import { CreatePostFormService } from './services/CreatePostFormService.js';
import { CreateRepostFormService } from './services/CreateRepostFormService.js';
import { EditCommentFormService } from './services/EditCommentFormService.js';
import { EditPostFormService } from './services/EditPostFormService.js';
import { ReplyFormService } from './services/ReplyFormService.js';
import { CommentService } from './services/CommentService.js';

export { FeedService };
export { PostService };
export { ReactionService };
export { PollService };
export { RepostService };
export { CommentFormService };
export { CreateCommentFormService };
export { CreatePostFormService };
export { CreateRepostFormService };
export { EditCommentFormService };
export { EditPostFormService };
export { ReplyFormService };
export { CommentService };

export async function registerFeedServices(registry) {
  registry.register('feed', new (await import('./services/FeedService.js')).FeedService());
  registry.register('post', new (await import('./services/PostService.js')).PostService());
  registry.register('reaction', new (await import('./services/ReactionService.js')).ReactionService());
  registry.register('poll', new (await import('./services/PollService.js')).PollService());
  registry.register('repost', new (await import('./services/RepostService.js')).RepostService());
  registry.register('createPostForm', new (await import('./services/CreatePostFormService.js')).CreatePostFormService());
  registry.register('editPostForm', new (await import('./services/EditPostFormService.js')).EditPostFormService());
  registry.register('createCommentForm', new (await import('./services/CreateCommentFormService.js')).CreateCommentFormService());
  registry.register('editPostForm', new (await import('./services/EditPostFormService.js')).EditPostFormService());
  registry.register('createCommentForm', new (await import('./services/CreateCommentFormService.js')).CreateCommentFormService());
  registry.register('editCommentForm', new (await import('./services/EditCommentFormService.js')).EditCommentFormService());
  registry.register('createRepostForm', new (await import('./services/CreateRepostFormService.js')).CreateRepostFormService());
  registry.register('replyForm', new (await import('./services/ReplyFormService.js')).ReplyFormService());
  registry.register('comment', new (await import('./services/CommentService.js')).CommentService());
  registry.register('commentForm', new (await import('./services/CommentFormService.js')).CommentFormService());
}