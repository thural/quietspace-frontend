import { BaseView } from '@/core/BaseView';

export class PostHeaderView extends BaseView {
  constructor({ post = null, children = [], createUserCard = null } = {}) {
    super({ post, children, createUserCard });
  }

  template() {
    return `<div class="post-header flex items-center gap-3"></div>`;
  }

  mountChildren() {
    if (this.props.createUserCard) {
      const userCard = this.props.createUserCard({ userId: this.props.post?.userId });
      this.element.appendChild(userCard.el || userCard.mount(document.createElement('div')));
      this.children.push(userCard);
    }

    const titleEl = document.createElement('h5');
    titleEl.textContent = this.props.post?.title || '';
    titleEl.className = 'm-0';
    this.element.appendChild(titleEl);

    const childArray = Array.isArray(this.props.children) ? this.props.children : [this.props.children];
    childArray.forEach(child => {
      if (child instanceof HTMLElement) {
        this.element.appendChild(child);
      }
    });
  }

  bindEvents() {
    const handler = (e) => e.stopPropagation();
    this.element.addEventListener('click', handler);
    this.autoDispose(() => this.element.removeEventListener('click', handler));
  }
}

export function PostHeader(props) {
  const instance = new PostHeaderView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default PostHeader;
