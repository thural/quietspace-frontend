import DefaultContainer from "@/components/shared/DefaultContainer";
import ErrorComponent from "@/components/shared/errors/ErrorComponent";
import Overlay from "@/components/shared/Overlay";
import LoaderStyled from "@/components/shared/LoaderStyled";
import InfinateScrollContainer from "@/components/shared/InfinateScrollContainer";
import { useFeed } from "@/services/hook/feed/useFeed";
import CreatePostForm from "./form/CreatePostForm";
import ToggleFormSection from "./fragments/ToggleFormSection";
import PostListBox from "./post/PostList";

/**
 * FeedContainer - Main feed container
 * @returns {{ mount: Function, destroy: Function }}
 */
export function FeedContainer() {
  let root = null;
  const childInstances = [];

  return {
    mount(container) {
      root = document.createElement('div');

      let data;
      try {
        data = useFeed();
      } catch (error) {
        const errorComp = ErrorComponent({ message: `error loading feed data: ${error.message}` });
        errorComp.mount(root);
        childInstances.push(errorComp);
        container.appendChild(root);
        return root;
      }

      const { user, posts, isOverlayOpen, toggleOverlay } = data;

      if (posts.isLoading || posts === undefined) {
        const loader = LoaderStyled();
        loader.mount(root);
        childInstances.push(loader);
        container.appendChild(root);
        return root;
      }

      if (posts.isError) {
        const errorComp = ErrorComponent({ message: posts.error?.message || 'Failed to load posts' });
        errorComp.mount(root);
        childInstances.push(errorComp);
        container.appendChild(root);
        return root;
      }

      const content = posts.data?.pages?.flatMap(page => page.content) || [];

      const defaultContainer = DefaultContainer();
      const containerEl = document.createElement('div');
      defaultContainer.mount(containerEl);

      const toggleSection = ToggleFormSection({ user, handleClick: toggleOverlay });
      toggleSection.mount(containerEl);
      childInstances.push(toggleSection);

      const hr = document.createElement('hr');
      hr.style.cssText = 'border:none;height:0.1px;background-color:#e9ecef;margin:1rem 0;';
      containerEl.appendChild(hr);

      const scrollContainer = InfinateScrollContainer({
        isFetchingNextPage: posts.isFetchingNextPage,
        hasNextPage: posts.hasNextPage,
        fetchNextPage: posts.fetchNextPage
      });

      const postList = PostListBox({ posts: content, isLoading: posts.isLoading });
      postList.mount(containerEl);
      childInstances.push(postList);

      scrollContainer.mount(containerEl);
      childInstances.push(scrollContainer);

      root.appendChild(containerEl);
      container.appendChild(root);
      return root;
    },

    destroy() {
      childInstances.forEach(c => c.destroy?.());
      root?.remove();
      root = null;
      childInstances.length = 0;
    }
  };
}

export default FeedContainer;
