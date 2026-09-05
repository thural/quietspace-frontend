import { validateIsNotUndefined } from "@/modules/validation";
import {getQueryData} from "@/modules/cache";


export const getSignedUser = () => {
    return getQueryData(["user"]);
}

export const getSignedUserElseThrow = () => {
    const user = getQueryData(["user"]);
    return validateIsNotUndefined({ user }).user;
}

export const getFollowingsByUserId = (userId) => {
    return getQueryData(["followings", { id: userId }]);
}

export const getFollowersByUserId = (userId) => {
    return getQueryData(["followers", { id: userId }]);
}

export const getFollowingsByUser = (userId) => {
    return getQueryData(["followings", { id: userId }]);
}

export const getFollowersByUser = (userId) => {
    return getQueryData(["followers", { id: userId }]);
}
