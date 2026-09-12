import { PostContentView } from './PostContent.js';
import { PhotoDisplayFactory } from '@/components/shared/PhotoDisplayFactory.js';
import { PollFactory } from '@/components/feed/poll-item/PollFactory.js';

export function PostContentFactory(props) {
  const instance = new PostContentView({
    ...props,
    createPhotoDisplay: PhotoDisplayFactory,
    createPollBox: PollFactory,
  });
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default PostContentFactory;
