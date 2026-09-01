import { BaseView } from '@/core/BaseView';
import { ConditionalView } from '@/components/shared/Conditional';
import { PhotoDisplayView } from '@/components/shared/PhotoDisplay';
import { escapeHtml } from '@/core/escapeHtml.js';
import { PollBoxView } from '../poll/Poll';

const DEFAULT_CONTENT_BLOCKS = [
  {
    key: 'text',
    test: (post) => !!post?.text,
    render: (post) => {
      const textEl = document.createElement('p');
      textEl.textContent = post.text;
      textEl.className = 'mt-4 mb-4 whitespace-prewrap';
      return textEl;
    },
  },
  {
    key: 'photo',
    test: (post) => !!post?.photo,
    render: (post, children) => {
      const photo = new PhotoDisplayView({ photoResponse: post.photo });
      children.push(photo);
      return photo.render();
    },
  },
  {
    key: 'poll',
    test: (post) => !!post?.poll,
    render: (post, children) => {
      const poll = new PollBoxView({ postId: post.id, pollData: post.poll });
      children.push(poll);
      return poll.render();
    },
  },
];

/**
 * PostContentView - Post content with text, photo, and poll
 */
export class PostContentView extends BaseView {
  constructor({ post = null, handleContentClick = null, contentBlocks = DEFAULT_CONTENT_BLOCKS } = {}) {
    super({ post, handleContentClick, contentBlocks });
  }

  template() {
    return `<div class="post-content"></div>`;
  }

  bindEvents() {
    if (this.props.handleContentClick) {
      const handler = (e) => this.props.handleContentClick(e);
      this.element.addEventListener('click', handler);
      this.autoDispose(() => this.element.removeEventListener('click', handler));
    }
  }

  mountChildren() {
    this.props.contentBlocks.forEach(({ test, render }) => {
      if (test(this.props.post)) {
        const el = render(this.props.post, this.children);
        if (el) this.element.appendChild(el);
      }
    });
  }
}

export function PostContent(props) {
  const instance = new PostContentView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default PostContent;
