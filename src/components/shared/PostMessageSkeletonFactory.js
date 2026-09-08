import { PostMessageSkeletonView } from './PostMessageSkeleton.js';

export function PostMessageSkeletonFactory(props) {
  const instance = new PostMessageSkeletonView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default PostMessageSkeletonFactory;
