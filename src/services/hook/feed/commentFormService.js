import {getSignedUserElseThrow} from "@/api/queries/useUserQueryCache";
import {postComment} from "@/services/data/useCommentData";

export const commentFormService = (postId, onClose) => {
    const signedUser = getSignedUserElseThrow();

    let commentInput = { postId: postId, userId: signedUser.id, text: '' };

    const handleEmojiInput = (inputText) => {
        commentInput = { ...commentInput, text: inputText };
    };

    const handleSubmit = () => {
        postComment(commentInput, onClose);
    };

    return {
        commentInput,
        handleEmojiInput,
        handleSubmit,
    };
};

export default commentFormService;
