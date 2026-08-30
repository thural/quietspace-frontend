import { BaseView } from '@/core/BaseView';
import { PostCardView } from '@/components/feed/post/PostCard.js';
import { PostReplyCardView } from '@/components/feed/post/PostReplyCard.js';
import { RepostCardView } from '@/components/feed/repost/RepostCard.js';
import { ErrorComponentView } from '@/components/shared/errors/ErrorComponent.js';
import { LoaderStyledView } from '@/components/shared/LoaderStyled.js';
import { getPostsByUserId, getRepliedPostsByUserId, getSavedPostsByUserId } from '@/services/data/usePostData.js';

export class UserPostListView extends BaseView {
  constructor({ userId, isReposts = false, isSavedPosts = false, isRepliedPosts = false } = {}) {
    super({ userId, isReposts, isSavedPosts, isRepliedPosts });
  }

  template() { return `<div class="user-post-list"></div>`; }

  render() {
    this.element = document.createElement('div');

    const loader = new LoaderStyledView();
    this.element.appendChild(loader.render());
    this.children.push(loader);

    const fetchFn = this.props.isRepliedPosts
      ? getRepliedPostsByUserId
      : this.props.isSavedPosts
        ? getSavedPostsByUserId
        : getPostsByUserId;

    fetchFn(this.props.userId).then((data) => {
      if (!this.element) return;
      loader.destroy();
      this.element.textContent = '';

      if (!data) {
        const err = new ErrorComponentView({ message: 'Failed to load posts' });
        this.element.appendChild(err.render());
        this.children.push(err);
        return;
      }

      const content = data.pages ? data.pages.flatMap(page => page.content) : [];
      const filtered = content.filter(post => !!post.repost === this.props.isReposts);

      if (filtered.length === 0) {
        const emptyEl = document.createElement('div');
        emptyEl.style.cssText = 'display:flex;align-items:center;justify-content:center;width:100%;padding:2rem;';
        const p = document.createElement('p');
        p.style.cssText = 'text-align:center;margin:0;color:#666;';
        p.textContent = 'No posts to display';
        emptyEl.appendChild(p);
        this.element.appendChild(emptyEl);
        return;
      }

      filtered.forEach((post) => {
        let postInstance;
        if (this.props.isRepliedPosts) {
          postInstance = new PostReplyCardView({ post, userId: this.props.userId });
        } else if (!post.repost) {
          postInstance = new PostCardView({ post });
        } else {
          postInstance = new RepostCardView({ post });
        }
        if (postInstance) {
          const wrapper = document.createElement('div');
          wrapper.appendChild(postInstance.render());
          this.element.appendChild(wrapper);
          this.children.push(postInstance);
        }
      });
    });

    return this.element;
  }
}

export function UserPostList(props) {
  const instance = new UserPostListView(props);
  return { mount(c) { c.appendChild(instance.render()); return instance.element; }, destroy() { instance.destroy(); } };
}
export default UserPostList;
