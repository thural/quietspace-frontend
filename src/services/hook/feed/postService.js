import {getSignedUserElseThrow} from "@/api/queries/useUserQueryCache";
import {ContentType} from "@/api/schemas/common";
import {ReactionType} from "@/api/schemas/reaction";
import {getComments} from "@/services/data/useCommentData";
import {deletePost} from "@/services/data/usePostData";
import { navigatePath } from "../shared/navigationService.js";
import {reactionService} from "./reactionService";

export const postService = (post) => {
    const signedUser = getSignedUserElseThrow();
    const postId = post.id;

    const handleNavigation = () => {
        navigatePath(`/feed/${postId}`);
    }

    const handleDeletePost = async () => {
        await deletePost(postId);
    }

    const handleReaction = reactionService(postId);

    const handleLike = () => {
        handleReaction(ContentType.POST, ReactionType.LIKE);
    }

    const handleDislike = () => {
        handleReaction(ContentType.POST, ReactionType.DISLIKE);
    }

    const comments = getComments(postId);
    const commentCount = comments?.data ? comments.data.page.totalElements : 0;
    const isMutable = signedUser?.role.toUpperCase() === "ADMIN" || post?.userId === signedUser?.id;
    const hasCommented = comments?.data ? comments.data.content.some(comment => comment.userId === signedUser.id) : false;

    return {
        comments,
        commentCount,
        hasCommented,
        handleDeletePost,
        handleLike,
        handleDislike,
        isMutable,
        handleNavigation,
    };
};

export default postService;
