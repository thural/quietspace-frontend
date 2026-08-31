import {getSignedUserElseThrow} from "@/api/queries/useUserQueryCache";
import {editPost, getPostByIdFn} from "@/services/data/usePostData";
import {toUpperFirstChar} from "@/utils/stringUtils";

export const editPostFormService = (postId, toggleForm) => {
    const editedPost = getPostByIdFn(postId);
    if (editedPost === undefined) throw new Error("editedPost is undefined");

    const pollData = editedPost.poll ? {
        options: editedPost.poll.options.map(option => option.label),
        dueDate: editedPost.poll.dueDate
    } : null;

    const requestBody = {
        title: editedPost.title,
        text: editedPost.text,
        userId: editedPost.userId,
        poll: pollData,
    };

    let postData = requestBody;

    const handleSubmit = (event) => {
        event.preventDefault();
        editPost(postData, postId, toggleForm);
    };

    const handleChange = (event) => {
        const { name, value } = event.target;
        postData = { ...postData, [name]: value };
    };

    const signedUser = getSignedUserElseThrow();
    const avatarPlaceholder = toUpperFirstChar(signedUser.username);

    return {
        postData,
        editCurrentPost: (data) => editPost(data, postId, toggleForm),
        handleSubmit,
        handleChange,
        signedUser,
        avatarPlaceholder
    };
};

export default editPostFormService;
