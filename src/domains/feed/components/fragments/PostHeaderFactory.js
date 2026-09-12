import { PostHeaderView } from './PostHeader.js';
import { UserCardFactory } from '@/components/shared/user-card/UserCardFactory.js';

export function PostHeaderFactory(props) {
  const instance = new PostHeaderView({
    ...props,
    createUserCard: UserCardFactory,
  });
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default PostHeaderFactory;
