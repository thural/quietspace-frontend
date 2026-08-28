import {getSignedUserElseThrow} from "@/api/queries/useUserQueryCache";
import {getPagedPosts} from "@/services/data/usePostData";

export const useFeed = () => {
    const user = getSignedUserElseThrow();
    const posts = getPagedPosts();

    let isOverlayOpen = false;
    const toggleOverlay = () => { isOverlayOpen = !isOverlayOpen; };

    return {
        user,
        posts,
        isOverlayOpen,
        toggleOverlay
    };
};

export default useFeed;
