import { BaseView } from '@/core/BaseView';
import { DefaultContainerView } from '@/components/shared/DefaultContainer';
import { ErrorComponentView } from '@/components/shared/errors/ErrorComponent';
import { OverlayView } from '@/components/shared/Overlay';
import { LoaderStyledView } from '@/components/shared/LoaderStyled';
import { InfinateScrollContainerView } from '@/components/shared/InfinateScrollContainer';
import { feedService } from '@/services/hook/feed/feedService';
import { CreatePostFormView } from './form/CreatePostForm';
import { ToggleFormSectionView } from './fragments/ToggleFormSection';
import { PostListBoxView } from './post/PostList';
import { EVENT, createScopedEmitter } from '@/core/EventBus';

/**
 * FeedContainerView - Main feed container
 * Data fetching happens in constructor; render() is DOM-only.
 * patchProps() enables incremental DOM updates without full re-render.
 */
export class FeedContainerView extends BaseView {
  constructor(props) {
    super(props);
    this._error = null;
    this._data = null;
    try {
      this._data = feedService();
    } catch (error) {
      this._error = error;
    }

    // Auto-refresh the feed when posts change elsewhere, without prop drilling.
    this._scoped = createScopedEmitter();
    this._scoped.on(EVENT.POST_CREATED, (e) => {
      if (e.detail?.source === 'other') this._refresh();
    });
    this._scoped.on(EVENT.POST_DELETED, () => this._refresh());
    this.autoDispose(() => this._scoped.destroy());
  }

  patchProps(_prevProps, _nextProps) {
    const prevData = _prevProps?._data;
    const nextData = this._data;

    if (!prevData || !nextData) return;

    // Update loader visibility if isLoading changed
    if (prevData.posts?.isLoading !== nextData.posts?.isLoading) {
      const loaderEl = this.$('.loader');
      if (loaderEl) {
        loaderEl.style.display = nextData.posts.isLoading ? 'block' : 'none';
      }
    }

    // Update error state if isError changed
    if (prevData.posts?.isError !== nextData.posts?.isError) {
      if (nextData.posts.isError) {
        const err = new ErrorComponentView({ message: nextData.posts.error?.message || 'Failed to load posts' });
        const oldError = this.element?.querySelector('.error-component');
        if (oldError) oldError.remove();
        this.element.appendChild(err.render());
        this.children.push(err);
      } else {
        const oldError = this.element?.querySelector('.error-component');
        if (oldError) {
          oldError.parentNode.removeChild(oldError);
          this.children = this.children.filter(c => c !== oldError);
        }
      }
    }

    // Update post list if posts.data changed
    if (
      prevData.posts?.data !== nextData.posts?.data ||
      JSON.stringify(prevData.posts?.pages) !== JSON.stringify(nextData.posts?.pages)
    ) {
      const postListEl = this.$('.feed__list');
      if (postListEl) {
        this.children.forEach(c => c.destroy());
        this.children = [];
        const content = nextData.posts.data?.pages?.flatMap(page => page.content) || [];
        const newPostList = new PostListBoxView({ posts: content, isLoading: nextData.posts.isLoading });
        postListEl.replaceWith(newPostList.render());
        this.children.push(newPostList);
      }
    }
  }

  async _refresh() {
    try {
      this._data = feedService();
      if (this.element && this.element.parentNode) {
        const parent = this.element.parentNode;
        const oldEl = this.element;
        this.children.forEach(c => c.destroy());
        this.children = [];
        const newEl = this.render();
        parent.replaceChild(newEl, oldEl);
      }
    } catch (e) {
      // ignore refresh errors
    }
  }

  template() {
    return `<div class="feed-container"></div>`;
  }

  render() {
    this.element = document.createElement('div');

    if (this._error) {
      const err = new ErrorComponentView({ message: `error loading feed data: ${this._error.message}` });
      this.element.appendChild(err.render());
      this.children.push(err);
      return this.element;
    }

    const { user, posts } = this._data;

    if (posts.isLoading || posts === undefined) {
      const loader = new LoaderStyledView();
      this.element.appendChild(loader.render());
      this.children.push(loader);
      return this.element;
    }

    if (posts.isError) {
      const err = new ErrorComponentView({ message: posts.error?.message || 'Failed to load posts' });
      this.element.appendChild(err.render());
      this.children.push(err);
      return this.element;
    }

    const content = posts.data?.pages?.flatMap(page => page.content) || [];

    const containerEl = document.createElement('div');

    const toggleSection = new ToggleFormSectionView({ user });
    containerEl.appendChild(toggleSection.render());
    this.children.push(toggleSection);

    const hr = document.createElement('hr');
    hr.className = 'divider';
    containerEl.appendChild(hr);

    const postList = new PostListBoxView({ posts: content, isLoading: posts.isLoading });
    containerEl.appendChild(postList.render());
    this.children.push(postList);

    const scrollContainer = new InfinateScrollContainerView({
      isFetchingNextPage: posts.isFetchingNextPage,
      hasNextPage: posts.hasNextPage,
      fetchNextPage: posts.fetchNextPage,
    });
    containerEl.appendChild(scrollContainer.render());
    this.children.push(scrollContainer);

    this.element.appendChild(containerEl);
    return this.element;
  }
}

export function FeedContainer(props) {
  const instance = new FeedContainerView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default FeedContainer;