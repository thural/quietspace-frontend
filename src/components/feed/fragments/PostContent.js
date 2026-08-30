import { BaseView } from '@/core/BaseView';
import { ConditionalView } from '@/components/shared/Conditional';
import { PhotoDisplayView } from '@/components/shared/PhotoDisplay';
import { escapeHtml } from '@/core/escapeHtml.js';
import { PollBoxView } from '../poll/Poll';

/**
 * PostContentView - Post content with text, photo, and poll
 */
export class PostContentView extends BaseView {
  constructor({ post = null, handleContentClick = null } = {}) {
    super({ post, handleContentClick });
  }

  template() {
    return `<div class="post-content"></div>`;
  }

  mountChildren() {
    if (this.props.handleContentClick) {
      this.element.addEventListener('click', (e) => this.props.handleContentClick(e));
    }

    const textEl = document.createElement('p');
    textEl.textContent = this.props.post?.text || '';
    textEl.className = 'mt-4 mb-4 whitespace-prewrap';
    this.element.appendChild(textEl);

    if (this.props.post?.photo) {
      const photo = new PhotoDisplayView({ photoResponse: this.props.post.photo });
      this.element.appendChild(photo.render());
      this.children.push(photo);
    }

    if (this.props.post?.poll) {
      const poll = new PollBoxView({ postId: this.props.post.id, pollData: this.props.post.poll });
      this.element.appendChild(poll.render());
      this.children.push(poll);
    }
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
