import { BaseView } from '@/core/BaseView';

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
      const err = this.props.createErrorComponent({ message: `error loading feed data: ${this._error.message}` });
      this.children.push(err);
      err.mount(this.element);
      return this.element;
    }

    if (!this._data) {
      const loader = this.props.createLoaderStyled();
      this.children.push(loader);
      loader.mount(this.element);
      return this.element;
    }

    const { user, posts } = this._data;

    if (posts.isLoading || posts === undefined) {
      const loader = this.props.createLoaderStyled();
      this.children.push(loader);
      loader.mount(this.element);
      return this.element;
    }

    if (posts.isError) {
      const err = this.props.createErrorComponent({ message: posts.error?.message || 'Failed to load posts' });
      this.children.push(err);
      err.mount(this.element);
      return this.element;
    }

    const content = posts.data?.pages?.flatMap(page => page.content) || [];

    const containerEl = document.createElement('div');

    const toggleSection = this.props.createToggleFormSection({ user });
    this.children.push(toggleSection);
    toggleSection.mount(containerEl);

    const hr = document.createElement('hr');
    hr.className = 'divider';
    containerEl.appendChild(hr);

    const postList = this.props.createPostList({ posts: content, isLoading: posts.isLoading });
    this.children.push(postList);
    postList.mount(containerEl);

    const scrollContainer = this.props.createInfiniteScroll({
      isFetchingNextPage: posts.isFetchingNextPage,
      hasNextPage: posts.hasNextPage,
      fetchNextPage: posts.fetchNextPage,
    });
    this.children.push(scrollContainer);
    scrollContainer.mount(containerEl);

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
