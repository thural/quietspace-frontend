import {getPostById, getPosts} from "@/api/queries/usePostQueryCache";
import {editPost} from "@/services/data/usePostData";
import {assertIsNotUndefined} from "@/utils/assertions";

export const editCommentFormService = (postId) => {
    const posts = getPosts();
    assertIsNotUndefined({ posts });

    const editedPost = getPostById(postId);
    if (editedPost === undefined) throw new Error("editedPost is undefined");

    const pollData = {
        options: editedPost.poll?.options.map(option => option.label) ?? [],
        dueDate: editedPost.poll?.dueDate ?? null
    };

    const requestBody = {
        text: editedPost.text,
        userId: editedPost.userId,
        poll: pollData,
    };

    let postData = requestBody;

    const handleSubmit = (event) => {
        event.preventDefault();
        editPost(postData, postId, () => console.log("Post edit initiated"));
    };

    const handleChange = (event) => {
        const { name, value } = event.target;
        postData = { ...postData, [name]: value };
    };

    return {
        postData,
        handleSubmit,
        handleChange,
    };
};

export default editCommentFormService;
