import {PHOTO_PATH, USER_PATH, USER_PROFILE_URL} from "@/constants/apiPath";
import apiClient from "../client";
import {ResId} from "@/api/schemas";
import {ProfileSettingsRequest, ProfileSettingsResponse, UserPage, UserResponse} from "@/api/schemas";


export const fetchUser = async (): Promise<UserResponse> => (
    await apiClient.get(USER_PROFILE_URL)
);

export const fetchUserById = async (userId: ResId): Promise<UserResponse> => (
    await apiClient.get(USER_PATH + `/${userId}`)
);

export const fetchUsersByQuery = async (queryText: string, pageParams?: string | undefined): Promise<UserPage> => (
    await apiClient.get(USER_PATH + `/search?username=${queryText}` + (pageParams || ""))
);

export const fetchToggleFollow = async (userId: ResId): Promise<any> => (
    await apiClient.post(USER_PATH + `/follow/${userId}/toggle-follow`)
);

export const fetchFollowers = async (userId: ResId, pageParams?: string | undefined): Promise<UserPage> => (
    await apiClient.get(USER_PATH + `/${userId}/followers` + (pageParams || ""))
);

export const fetchFollowings = async (userId: ResId, pageParams?: string | undefined): Promise<UserPage> => (
    await apiClient.get(USER_PATH + `/${userId}/followings` + (pageParams || ""))
);

export const fetchSaveSettings = async (request: ProfileSettingsRequest): Promise<ProfileSettingsResponse> => (
    await apiClient.patch(USER_PROFILE_URL + "/settings", request)
);

export const fetchRemoveFollower = async (userId: ResId): Promise<any> => (
    await apiClient.post(USER_PATH + `/followers/remove/${userId}`)
);

export const fetchBlockUserById = async (userId: ResId): Promise<any> => (
    await apiClient.post(USER_PROFILE_URL + `/block/${userId}`)
);

export const fetchUploadPhoto = async (body: FormData): Promise<string> => (
    await apiClient.post(PHOTO_PATH + "/profile", body, { headers: { 'Content-Type': 'multipart/form-data' } })
);

export const fetchGetPhotoByUserId = async (userId: ResId): Promise<string> => (
    await apiClient.get(PHOTO_PATH + `/profile/${userId}`)
);

export const fetchDeletePhotoByUserId = async (userId: ResId): Promise<any> => (
    await apiClient.delete(PHOTO_PATH + `/profile/${userId}`)
);