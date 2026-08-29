import DefaultContainer from "@/components/shared/DefaultContainer";
import { useParams } from "react-router-dom";
import CommentPanel from "./comment/CommentPanel";
import PostLoader from "./post/PostLoader";
import { validateIsNotUndefined } from "@/utils/validations";

/**
 * PostContainer - Container for viewing a single post with comments
 * @returns {{ mount: Function, destroy: Function }}
 */
export function PostContainer() {
  let root = null;
  const childInstances = [];

  return {
    mount(container) {
      root = document.createElement('div');

      const { postId } = useParams();
      const { postId: validPostId } = validateIsNotUndefined({ postId });

      const defaultContainer = DefaultContainer();
      const containerEl = document.createElement('div');
      defaultContainer.mount(containerEl);

      const postLoader = PostLoader({ postId: validPostId });
      postLoader.mount(containerEl);
      childInstances.push(postLoader);

      const commentPanel = CommentPanel({ postId });
      commentPanel.mount(containerEl);
      childInstances.push(commentPanel);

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

export default PostContainer;
