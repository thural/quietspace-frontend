import {getSignedUserElseThrow} from "@/api/queries/useUserQueryCache";
import {getPagedPosts} from "@/services/data/usePostData";

export const feedService = () => {
    const user = getSignedUserElseThrow();
    const posts = getPagedPosts();

    return {
        user,
        posts,
    };
};

export default feedService;
