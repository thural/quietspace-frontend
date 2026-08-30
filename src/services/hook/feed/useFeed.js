import {getSignedUserElseThrow} from "@/api/queries/useUserQueryCache";
import {getPagedPosts} from "@/services/data/usePostData";

export const useFeed = () => {
    const user = getSignedUserElseThrow();
    const posts = getPagedPosts();

    return {
        user,
        posts,
    };
};

export default useFeed;
