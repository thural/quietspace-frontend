import { BaseView } from '@/core/BaseView';
import { VirtualListView } from '@/components/shared/VirtualList.js';
import { PostSkeletonView } from '@/components/shared/PostSkeleton.js';

const POST_ITEM_HEIGHT = 200;

export class PostListBoxView extends BaseView {
  constructor({ posts = [], isLoading = false, createPostCard = null, createRepostCard = null } = {}) {
    super({ posts, isLoading, createPostCard, createRepostCard });
  }

  template() {
    return `<div class="feed__list"></div>`;
  }

  render() {
    this.element = document.createElement('div');
    this.element.className = 'feed__list';

    if (this.props.isLoading || !this.props.posts || this.props.posts.length === 0) {
      const placeholderHeight = 75;
      const numPlaceholders = Math.ceil(window.innerHeight / placeholderHeight);
      for (let i = 0; i < numPlaceholders; i++) {
        const skeleton = new PostSkeletonView();
        const wrapper = document.createElement('div');
        wrapper.appendChild(skeleton.render());
        this.element.appendChild(wrapper);
        this.children.push(skeleton);
      }
    } else {
      const list = new VirtualListView({
        items: this.props.posts,
        itemHeight: POST_ITEM_HEIGHT,
        bufferSize: 5,
        renderItem: (post) => {
          const isRepost = !!post.repost;
          let child;
          if (isRepost && this.props.createRepostCard) {
            child = this.props.createRepostCard({ post });
          } else if (this.props.createPostCard) {
            child = this.props.createPostCard({ post });
          } else {
            throw new Error('Post card factory not provided');
          }
          return {
            mount(c) { child.mount(c); },
            destroy() { child.destroy(); }
          };
        },
      });
      this.element.appendChild(list.render());
      this.children.push(list);
    }

    return this.element;
  }
}

export function PostListBox(props) {
  const instance = new PostListBoxView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default PostListBox;
