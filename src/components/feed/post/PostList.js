import { BaseView } from '@/core/BaseView';
import { PostSkeletonView } from '@/components/shared/PostSkeleton';
import { VirtualListView } from '@/components/shared/VirtualList';
import RepostCard from '../repost-card/RepostCard';
import { PostCardView } from '../post-card/PostCard';

const POST_ITEM_HEIGHT = 200;

const POST_CARD_REGISTRY = {
  repost: {
    test: (post) => !!post.repost,
    create: (post) => new RepostCard({ post }),
  },
  original: {
    test: (post) => !post.repost,
    create: (post) => new PostCardView({ post }),
  },
};

/**
 * PostListBoxView - List of posts or loading skeletons
 */
export class PostListBoxView extends BaseView {
  constructor({ posts = [], isLoading = false, postCardRegistry = POST_CARD_REGISTRY } = {}) {
    super({ posts, isLoading, postCardRegistry });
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
      const registry = this.props.postCardRegistry;
      const list = new VirtualListView({
        items: this.props.posts,
        itemHeight: POST_ITEM_HEIGHT,
        bufferSize: 5,
        renderItem: (post) => {
          const entry = Object.values(registry).find(r => r.test(post));
          const card = entry ? entry.create(post) : new PostCardView({ post });
          return {
            mount(c) { c.appendChild(card.render()); },
            destroy() { card.destroy(); }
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
