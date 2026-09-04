import { BaseView } from '@/core/BaseView';
import { ErrorComponentView } from '@/components/shared/errors/ErrorComponent';
import { LoaderStyledView } from '@/components/shared/LoaderStyled';
import { InfinateScrollContainerView } from '@/components/shared/InfinateScrollContainer';
import { ToggleFormSectionView } from '@/components/feed/fragments/ToggleFormSection';
import { PostListBoxView } from '@/components/feed/post/PostList';

/**
 * FeedContainerView - Main feed container
 * Dumb UI view that only handles DOM rendering.
 * Business logic is delegated to FeedContainerPresenter.
 */
export class FeedContainerView extends BaseView {
  constructor(props) {
    super(props);
    this._error = null;
    this._data = null;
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

    if (!this._data) {
      const loader = new LoaderStyledView();
      this.element.appendChild(loader.render());
      this.children.push(loader);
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

  setData(data) {
    this._data = data;
  }

  setError(error) {
    this._error = error;
  }

  refresh() {
    if (this.element && this.element.parentNode) {
      const parent = this.element.parentNode;
      const oldEl = this.element;
      this.children.forEach(c => c.destroy());
      this.children = [];
      const newEl = this.render();
      parent.replaceChild(newEl, oldEl);
    }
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