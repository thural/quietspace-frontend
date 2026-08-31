import {getSignedUserElseThrow} from "@/api/queries/useUserQueryCache";
import {postComment} from "@/services/data/useCommentData";
import {toUpperFirstChar} from "@/utils/stringUtils";
import {isComment} from "@/utils/typeUtils";

export const createCommentFormService = (postItem, handleClose) => {
    const signedUser = getSignedUserElseThrow();
    let initState;

    if (isComment(postItem)) {
        initState = { postId: postItem.postId, parentId: postItem.id, userId: signedUser.id, text: '' };
    } else {
        initState = { postId: postItem.id, userId: signedUser.id, text: '' };
    }

    let commentData = initState;

    const handleChange = (inputText) => {
        commentData = { ...commentData, text: inputText };
    };

    const addComment = (commentData) => postComment(commentData, handleClose);
    const handleSubmit = () => addComment(commentData);

    const userAvatarPlaceholder = toUpperFirstChar(signedUser.username);
    const authorAvatarPlaceholder = toUpperFirstChar(postItem.username);
    const inputValue = commentData.text;

    return {
        inputValue,
        addComment,
        commentData,
        handleChange,
        handleSubmit,
        userId: signedUser.id,
        authorId: postItem.userId,
        userAvatarPlaceholder,
        authorAvatarPlaceholder,
    };
};

export default createCommentFormService;
