import { BaseView } from '@/core/BaseView';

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
];

export class PostContentView extends BaseView {
  constructor({ post = null, handleContentClick = null, contentBlocks = DEFAULT_CONTENT_BLOCKS, createPhotoDisplay = null, createPollBox = null } = {}) {
    super({ post, handleContentClick, contentBlocks, createPhotoDisplay, createPollBox });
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
        const el = render(this.props.post, this.children, this.props);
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
