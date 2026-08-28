import useUserQueryCache from "@/api/queries/useUserQueryCache";
import {useGetPostsByUserId} from "@/services/data/usePostData";
import {useGetFollowers, useGetFollowings, useGetUserById} from "@/services/data/useUserData";
import {useEffect, useState} from "react";
import useNavigation from "../shared/useNavigation";

const useUserProfile = (userId) => {
    const { getSignedUserElseThrow } = useUserQueryCache();
    const signedUser = getSignedUserElseThrow();
    if (userId === undefined) throw new Error("userId is undefined");

    const [isHasAccess, setIsHasAccss] = useState({ data: false, isLoading: true, isError: false });

    const user = useGetUserById(userId);
    const userPosts = useGetPostsByUserId(userId);
    if (signedUser === undefined || user === undefined) throw new Error("signedUser is undefined");

    const followers = useGetFollowers(userId);
    const followings = useGetFollowings(userId);

    const [viewFollowers, setViewFollowers] = useState(false);
    const toggleFollowers = () => setViewFollowers(!viewFollowers);

    const [viewFollowings, setViewFollowings] = useState(false);
    const toggleFollowings = () => setViewFollowings(!viewFollowings);

    const updateState = () => {
        if (user.isLoading || followers.isLoading) return;
        if (user.isError || followers.isError) {
            setIsHasAccss({ ...isHasAccess, isError: true });
            return;
        }
        if (user.data === undefined || followers.data === undefined) {
            setIsHasAccss({ ...isHasAccess, isError: true });
            return;
        }
        const followersContent = followers.data?.pages.flatMap((page) => page.content);
        const isFollowing = followersContent.some(user => user.id === signedUser.id);
        setIsHasAccss({ ...isHasAccess, isLoading: false, data: (!user.data.isPrivateAccount || isFollowing) });
    }

    const postsCount = userPosts.data?.pages[0].page.totalElements;
    const followingsCount = followings.data?.pages[0].page.totalElements;
    const followersCount = followers.data?.pages[0].page.totalElements;

    useEffect(updateState, [user.data, followers.data]);

    return {
        user,
        postsCount,
        followingsCount,
        followersCount,
        followers,
        followings,
        isHasAccess,
        userPosts,
        viewFollowers,
        viewFollowings,
        toggleFollowers,
        toggleFollowings,
    }
}

export const useCurrentProfile = () => {
    const { navigatePath } = useNavigation();
    const { getSignedUserElseThrow } = useUserQueryCache();
    const signedUser = getSignedUserElseThrow();
    const userPosts = useGetPostsByUserId(signedUser.id);

    const followers = useGetFollowers(signedUser.id);
    const followings = useGetFollowings(signedUser.id);

    const [viewFollowers, setViewFollowers] = useState(false);
    const toggleFollowers = () => setViewFollowers(!viewFollowers);

    const [viewFollowings, setViewFollowings] = useState(false);
    const toggleFollowings = () => setViewFollowings(!viewFollowings);

    const handleSignout = () => navigatePath("/signout");

    const postsCount = userPosts.data?.pages[0].page.totalElements;
    const followingsCount = followings.data?.pages[0].page.totalElements;
    const followersCount = followers.data?.pages[0].page.totalElements;

    return {
        signedUser,
        userPosts,
        followers,
        followings,
        postsCount,
        followingsCount,
        followersCount,
        viewFollowers,
        viewFollowings,
        toggleFollowings,
        toggleFollowers,
        handleSignout
    }
}

export default useUserProfile;
