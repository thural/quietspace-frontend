import { BaseView } from '@/core/BaseView';
import { PostHeaderView } from '../fragments/PostHeader';

/**
 * PostCardBaseView - Base post card with header and text
 */
export class PostCardBaseView extends BaseView {
  constructor({ post = null, lineClamp = 5 } = {}) {
    super({ post, lineClamp });
  }

  template() {
    return `<div class="post-card-base"></div>`;
  }

  mountChildren() {
    const header = new PostHeaderView({ post: this.props.post });
    this.element.appendChild(header.render());
    this.children.push(header);

    const textEl = document.createElement('p');
    textEl.textContent = this.props.post?.text || '';
    textEl.className = 'text--line-clamp';
    textEl.style.setProperty('--webkit-line-clamp', this.props.lineClamp.toString());
    this.element.appendChild(textEl);
  }
}

export function PostCardBase(props) {
  const instance = new PostCardBaseView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default PostCardBase;
