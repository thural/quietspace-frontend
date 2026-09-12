import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { PostCardView } from './PostCard';
import { PostCardPresenter } from './PostCardPresenter';
import { ServiceRegistry } from '@/core/ServiceRegistry';

const services = ServiceRegistry.getAll();

export function createPostCardFactory() {
  return createViewPresenterFactory(
    PostCardView,
    PostCardPresenter,
    { post: services.post, reaction: services.reaction }
  );
}

export const PostCardFactory = createPostCardFactory;
export default createPostCardFactory;
