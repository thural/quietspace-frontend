import PostCard from "./PostCard";
import ErrorComponent from "@/components/shared/errors/ErrorComponent";
import PostSkeleton from "@/components/shared/PostSkeleton";
import { getLatestComment as useGetLatestComment } from "@/services/data/useCommentData";
import { getUserById as useGetUserById } from "@/services/data/useUserData";
import CommentBox from "../comment/Comment";

/**
 * PostReplyCard - Post with latest comment
 * @param {Object} options
 * @param {Object} options.post - Post data
 * @param {string|number} options.userId - User ID
 * @returns {{ mount: Function, destroy: Function }}
 */
export function PostReplyCard({ post = null, userId = null } = {}) {
  let root = null;
  const childInstances = [];

  return {
    mount(container) {
      root = document.createElement('div');

      try {
        if (!userId) throw new Error("userId is undefined");
        if (!post) throw new Error("post is undefined");

        const userData = useGetUserById(userId);
        const commentData = useGetLatestComment(userId, post.id);

        if (userData.isError) throw userData.error;
        if (commentData.isError) throw commentData.error;

        const { data: user, isLoading: isUserLoading } = userData;
        const { data: comment, isLoading: isCommentLoading } = commentData;

        if (isCommentLoading || isUserLoading || !user || !comment) {
          const skeleton = PostSkeleton();
          skeleton.mount(root);
          childInstances.push(skeleton);
        } else {
          const postCard = PostCard({ post, isMenuHidden: true });
          postCard.mount(root);
          childInstances.push(postCard);

          const commentBox = CommentBox({ comment });
          commentBox.mount(root);
          childInstances.push(commentBox);
        }
      } catch (error) {
        const errorComp = ErrorComponent({ message: error.message });
        errorComp.mount(root);
        childInstances.push(errorComp);
      }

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

export default PostReplyCard;
