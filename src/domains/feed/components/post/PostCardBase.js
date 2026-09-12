import { BaseView } from '@/core/BaseView';

export class PostCardBaseView extends BaseView {
  constructor({ post = null, lineClamp = 5, createPostHeader = null } = {}) {
    super({ post, lineClamp, createPostHeader });
  }

  template() {
    return `<div class="post-card-base"></div>`;
  }

  mountChildren() {
    if (this.props.createPostHeader) {
      const header = this.props.createPostHeader({ post: this.props.post });
      this.element.appendChild(header.el || header.mount(document.createElement('div')));
      this.children.push(header);
    }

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
