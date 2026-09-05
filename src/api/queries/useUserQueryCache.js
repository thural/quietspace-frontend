import { ValidationUtils } from "@/modules/validation";
import {getQueryData} from "@/core/queryCache";

const { validateIsNotUndefined } = ValidationUtils;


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
