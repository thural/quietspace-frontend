import { fetchReaction } from "@/api/requests/postRequests";
import { invalidateQueries } from "@/core/queryCache";


export const toggleReaction = async (postId, reactionBody) => {
    try {
        const data = await fetchReaction(reactionBody);
        console.log("response data on user reaction: ", data);
        invalidateQueries(["posts", postId]);
        return data;
    } catch (error) {
        console.log("error on reacting post: ", error.message);
    }
};
