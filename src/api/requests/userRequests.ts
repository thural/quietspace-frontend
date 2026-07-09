import { PHOTO_PATH, USER_PATH } from "@/constants/apiPath";
import { getWrappedApiResponse } from "./fetchApiUtils";
import { JwtToken, ResId } from "../schemas/inferred/common";
import { CursorUserPage, UserPage, UserResponse, ProfileSettingsRequest, ProfileSettingsResponse } from "../schemas/inferred/user";


export const fetchUser = async (token: JwtToken): Promise<UserResponse> => (
    await getWrappedApiResponse(USER_PATH + "/me", 'GET', null, token)
).json();

export const fetchUserById = async (userId: ResId, token: JwtToken): Promise<UserResponse> => (
    await getWrappedApiResponse(USER_PATH + `/${userId}`, 'GET', null, token)
).json();

export const fetchUsersByQuery = async (queryText: string, token: JwtToken, pageParams?: string | undefined): Promise<UserPage> => (
    await getWrappedApiResponse(USER_PATH + `/search?username=${queryText}` + (pageParams || ""), 'GET', null, token)
).json();

export const fetchFollowUser = async (userId: ResId, token: JwtToken): Promise<Response> => (
    await getWrappedApiResponse(USER_PATH + `/${userId}/follow`, 'POST', null, token)
);

export const fetchUnfollowUser = async (userId: ResId, token: JwtToken): Promise<Response> => (
    await getWrappedApiResponse(USER_PATH + `/${userId}/follow`, 'DELETE', null, token)
);

export const fetchFollowers = async (userId: ResId, token: JwtToken, pageParams?: string | undefined): Promise<CursorUserPage> => (
    await getWrappedApiResponse(USER_PATH + `/${userId}/followers` + (pageParams || ""), 'GET', null, token)
).json();

export const fetchFollowings = async (userId: ResId, token: JwtToken, pageParams?: string | undefined): Promise<CursorUserPage> => (
    await getWrappedApiResponse(USER_PATH + `/${userId}/following` + (pageParams || ""), 'GET', null, token)
).json();

export const fetchSaveSettings = async (request: ProfileSettingsRequest, token: JwtToken): Promise<ProfileSettingsResponse> => (
    await getWrappedApiResponse(USER_PATH + "/me/settings", 'PUT', request, token)
).json();

export const fetchRemoveFollower = async (userId: ResId, followerId: ResId, token: JwtToken): Promise<Response> => (
    await getWrappedApiResponse(USER_PATH + `/${userId}/followers/${followerId}`, 'DELETE', null, token)
);

export const fetchBlockUserById = async (userId: ResId, token: JwtToken): Promise<Response> => (
    await getWrappedApiResponse(USER_PATH + `/me/block/${userId}`, 'POST', null, token)
);

export const fetchUploadPhoto = async (body: FormData, token: JwtToken): Promise<string> => (
    await getWrappedApiResponse(PHOTO_PATH + "/profile", 'POST', body, token, null)
).json();