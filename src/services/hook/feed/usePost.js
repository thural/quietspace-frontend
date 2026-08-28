import {getSignedUserElseThrow} from "@/api/queries/useUserQueryCache";
import {ContentType} from "@/api/schemas/common";
import {ReactionType} from "@/api/schemas/reaction";
import {getComments} from "@/services/data/useCommentData";
import {deletePost} from "@/services/data/usePostData";
import useNavigation from "../shared/useNavigation";
import {useReaction} from "./useReaction";

export const usePost = (post) => {
    const signedUser = getSignedUserElseThrow();
    const { navigatePath } = useNavigation();
    const postId = post.id;

    const handleNavigation = (e) => {
        e && e.stopPropagation();
        navigatePath(`/feed/${postId}`);
    }

    const handleDeletePost = async (e) => {
        e && e.stopPropagation();
        await deletePost(postId);
    }

    const handleReaction = useReaction(postId);

    const handleLike = (e) => {
        e && e.stopPropagation();
        handleReaction(ContentType.POST, ReactionType.LIKE);
    }

    const handleDislike = (event) => {
        event.stopPropagation();
        handleReaction(ContentType.POST, ReactionType.DISLIKE);
    }

    let commentFormView = false;
    const toggleCommentForm = (e) => {
        e && e.stopPropagation();
        commentFormView = !commentFormView;
    }

    let isOverlayOpen = false;
    const toggleEditForm = (e) => {
        e && e.stopPropagation();
        isOverlayOpen = !isOverlayOpen;
    };

    let repostFormView = false;
    const toggleRepostForm = (e) => {
        e && e.stopPropagation();
        repostFormView = !repostFormView;
    }

    let shareFormview = false;
    const toggleShareForm = (e) => {
        e && e.stopPropagation();
        shareFormview = !shareFormview;
    }

    const comments = getComments(postId);
    const commentCount = comments?.data ? comments.data.page.totalElements : 0;
    const isMutable = signedUser?.role.toUpperCase() === "ADMIN" || post?.userId === signedUser?.id;
    const hasCommented = comments?.data ? comments.data.content.some(comment => comment.userId === signedUser.id) : false;

    return {
        comments,
        commentCount,
        hasCommented,
        shareFormview,
        handleDeletePost,
        handleLike,
        handleDislike,
        isMutable,
        isOverlayOpen,
        commentFormView,
        repostFormView,
        toggleShareForm,
        toggleRepostForm,
        toggleEditForm,
        toggleCommentForm,
        handleNavigation,
    };
};

export default usePost;
