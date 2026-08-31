import {
    fetchBlockUserById,
    fetchFollowers,
    fetchFollowings,
    fetchSaveSettings,
    fetchToggleFollow,
    fetchUploadPhoto,
    fetchUser,
    fetchUserById,
    fetchUsersByQuery
} from "@/api/requests/userRequests";
import { getSignedUser } from "@/api/queries/useUserQueryCache";
import { setQueryData, invalidateQueries } from "@/core/queryCache";
import { useAuthStore } from "../store/zustand";
import { buildPageParams, getNextPageParam } from "@/utils/fetchUtils";
import { emit, EVENT } from "@/core/EventBus";


export const getCurrentUser = async () => {
    const { isAuthenticated } = useAuthStore.getState();
    if (!isAuthenticated) return;

    try {
        const data = await fetchUser();
        setQueryData(["user"], data);
        return data;
    } catch (error) {
        console.log("error fetching current user:", error.message);
    }
};


export const queryUsers = async (inputText, callBackFunc) => {
    const signedUser = getSignedUser();

    if (signedUser === undefined) {
        throw new Error("could not perform user query, userId is undefined, ");
    }

    try {
        const pagedData = await fetchUsersByQuery(inputText);
        console.log("user query success:", pagedData);
        if (callBackFunc) callBackFunc(
            pagedData.content.filter(user => user.id !== signedUser.id));
        return pagedData;
    } catch (error) {
        console.log("error on querying users: ", error.message);
    }
};


export const getUserById = async (userId) => {
    try {
        const data = await fetchUserById(userId);
        setQueryData(["users", userId], data);
        return data;
    } catch (error) {
        console.log("error fetching user by id:", error.message);
    }
};


export const getFollowers = async (userId, pageParam = 0) => {
    const { isAuthenticated } = useAuthStore.getState();
    if (!isAuthenticated) return;

    try {
        const pageParams = buildPageParams(pageParam, 9);
        const data = await fetchFollowers(userId, pageParams);
        return data;
    } catch (error) {
        console.log("error fetching followers:", error.message);
    }
};


export const getFollowings = async (userId, pageParam = 0) => {
    const { isAuthenticated } = useAuthStore.getState();
    if (!isAuthenticated) return;

    try {
        const pageParams = buildPageParams(pageParam, 9);
        const data = await fetchFollowings(userId, pageParams);
        return data;
    } catch (error) {
        console.log("error fetching followings:", error.message);
    }
};


export const toggleFollow = async (userId) => {
    try {
        const data = await fetchToggleFollow(userId);
        console.log("toggle follow success response:", data);
        invalidateQueries(["followings", userId]);
        const nowFollowing = data?.following ?? data?.isFollowing ?? true;
        if (nowFollowing) {
            emit(EVENT.USER_FOLLOWED, { userId, followedAt: Date.now() });
        } else {
            emit(EVENT.USER_UNFOLLOWED, { userId, unfollowedAt: Date.now() });
        }
        return data;
    } catch (error) {
        console.log("error on toggling follow: ", error.message);
    }
};

export const blockUser = async (userId) => {
    try {
        const data = await fetchBlockUserById(userId);
        console.log("block user response:", data);
        invalidateQueries(["followings", userId]);
        invalidateQueries(["followers", userId]);
        return data;
    } catch (error) {
        console.log("error on blocking user: ", error.message);
    }
};

export const saveProfileSettings = async (settingsForm) => {
    try {
        const data = await fetchSaveSettings(settingsForm);
        console.log("save profile settings success response:", data);
        invalidateQueries(["user"]);
        return data;
    } catch (error) {
        console.log("error on saving user profile settings: ", error.message);
    }
};

export const uploadProfilePhoto = async (formData, toggleForm) => {
    try {
        const data = await fetchUploadPhoto(formData);
        console.log("upload profile photo success response:", data);
        invalidateQueries(["user"]);
        toggleForm();
        return data;
    } catch (error) {
        console.log("error on uploading user profile photo: ", error.message);
        alert(`error on uploading user profile photo: ", ${error.message}`);
        toggleForm();
    }
};
