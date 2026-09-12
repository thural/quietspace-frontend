import { PostInteractionsView } from './PostInteractions.js';
import { LikeToggleFactory } from '@/components/feed/fragments/LikeToggleFactory.js';
import { DislikeToggleFactory } from '@/components/feed/fragments/DislikeToggleFactory.js';
import { CommentToggleFactory } from '@/components/feed/fragments/CommentToggleFactory.js';
import { ShareMenuFactory } from '@/components/feed/fragments/ShareMenuFactory.js';
import { PostStatsFactory } from '@/components/feed/fragments/PostStatsFactory.js';

export function PostInteractionsFactory(props) {
  const instance = new PostInteractionsView({
    ...props,
    createLikeToggle: LikeToggleFactory,
    createDislikeToggle: DislikeToggleFactory,
    createCommentToggle: CommentToggleFactory,
    createShareMenu: ShareMenuFactory,
    createPostStats: PostStatsFactory,
  });
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default PostInteractionsFactory;
