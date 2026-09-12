import { PostCardBaseView } from './PostCardBase.js';
import { PostHeaderFactory } from '@/components/feed/fragments/PostHeaderFactory.js';

export function PostCardBaseFactory(props) {
  const instance = new PostCardBaseView({
    ...props,
    createPostHeader: PostHeaderFactory,
  });
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default PostCardBaseFactory;
