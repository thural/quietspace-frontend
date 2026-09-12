import { BaseView } from '@/core/BaseView';

export class UserPostListView extends BaseView {
  constructor({
    userId,
    isReposts = false,
    isSavedPosts = false,
    isRepliedPosts = false,
    createPostCard = null,
    createPostReplyCard = null,
    createRepostCard = null,
    createErrorComponent = null,
    createLoaderStyled = null,
  } = {}) {
    super({
      userId, isReposts, isSavedPosts, isRepliedPosts,
      createPostCard, createPostReplyCard, createRepostCard,
      createErrorComponent, createLoaderStyled,
    });
  }

  template() { return `<div class="user-post-list"></div>`; }

  setLoading(isLoading) {
    if (isLoading) {
      this.element.textContent = '';
      if (this.props.createLoaderStyled) {
        const loader = this.props.createLoaderStyled();
        const wrapper = document.createElement('div');
        loader.mount(wrapper);
        this.element.appendChild(wrapper);
        this.children.push(loader);
      }
    }
  }

  setError(error) {
    if (error) {
      this.element.textContent = '';
      if (this.props.createErrorComponent) {
        const err = this.props.createErrorComponent({ message: 'Failed to load posts' });
        const wrapper = document.createElement('div');
        err.mount(wrapper);
        this.element.appendChild(wrapper);
        this.children.push(err);
      }
    }
  }

  setPosts(data) {
    this.element.textContent = '';

    if (!data) {
      if (this.props.createErrorComponent) {
        const err = this.props.createErrorComponent({ message: 'Failed to load posts' });
        const wrapper = document.createElement('div');
        err.mount(wrapper);
        this.element.appendChild(wrapper);
        this.children.push(err);
      }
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
        if (this.props.createPostReplyCard) {
          postInstance = this.props.createPostReplyCard({ post, userId: this.props.userId });
        }
      } else if (!post.repost) {
        if (this.props.createPostCard) {
          postInstance = this.props.createPostCard({ post });
        }
      } else {
        if (this.props.createRepostCard) {
          postInstance = this.props.createRepostCard({ post });
        }
      }
      if (postInstance) {
        const wrapper = document.createElement('div');
        postInstance.mount(wrapper);
        this.element.appendChild(wrapper);
        this.children.push(postInstance);
      }
    });
  }

  render() {
    this.element = document.createElement('div');
    return this.element;
  }
}

export function UserPostList(props) {
  const instance = new UserPostListView(props);
  return { mount(c) { c.appendChild(instance.render()); return instance.element; }, destroy() { instance.destroy(); } };
}

export default UserPostList;
