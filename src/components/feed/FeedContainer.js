import { BaseView } from '@/core/BaseView';
import { DefaultContainerView } from '@/components/shared/DefaultContainer';
import { ErrorComponentView } from '@/components/shared/errors/ErrorComponent';
import { OverlayView } from '@/components/shared/Overlay';
import { LoaderStyledView } from '@/components/shared/LoaderStyled';
import { InfinateScrollContainerView } from '@/components/shared/InfinateScrollContainer';
import { useFeed } from '@/services/hook/feed/useFeed';
import { CreatePostFormView } from './form/CreatePostForm';
import { ToggleFormSectionView } from './fragments/ToggleFormSection';
import { PostListBoxView } from './post/PostList';

/**
 * FeedContainerView - Main feed container
 */
export class FeedContainerView extends BaseView {
  template() {
    return `<div class="feed-container"></div>`;
  }

  render() {
    this.element = document.createElement('div');

    let data;
    try {
      data = useFeed();
    } catch (error) {
      const err = new ErrorComponentView({ message: `error loading feed data: ${error.message}` });
      this.element.appendChild(err.render());
      this.children.push(err);
      return this.element;
    }

    const { user, posts, isOverlayOpen, toggleOverlay } = data;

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

    const toggleSection = new ToggleFormSectionView({ user, handleClick: toggleOverlay });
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
