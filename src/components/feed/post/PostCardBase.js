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
    textEl.style.cssText = `margin:0.5rem 0;overflow:hidden;display:-webkit-box;-webkit-line-clamp:${this.props.lineClamp};-webkit-box-orient:vertical;`;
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
