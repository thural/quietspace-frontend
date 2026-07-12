import { ContentResponse, PagedResponse, ResId } from "./common"

export enum StatusType {
    ONLINE = "ONLINE",
    OFFLINE = "OFFLINE"
}

export interface UserRepresentation {
    email: string
    firstname: string
    lastname: string
    statusType: StatusType
    username: string
}

export interface ProfileSettingsRequest {

    bio?: string
    isPrivateAccount?: boolean
    isNotificationsMuted?: boolean
    isAllowPublicGroupChatInvite?: boolean
    isAllowPublicMessageRequests?: boolean
    isAllowPublicComments?: boolean
    isHideLikeCounts?: boolean

}

export interface ProfileSettingsResponse {

    bio?: string
    blockedUserIds: Array<ResId>
    isPrivateAccount?: boolean
    isNotificationsMuted?: boolean
    isAllowPublicGroupChatInvite?: boolean
    isAllowPublicMessageRequests?: boolean
    isAllowPublicComments?: boolean
    isHideLikeCounts?: boolean

}

export interface UserSchema {
    id: string | number
    role: string
    username: string
    email: string
    isPrivateAccount: boolean
    settings: ProfileSettingsResponse
    bio: string
    photo?: {
        id: ResId
        name: string
        type: string
        data: string
    }
    isFollower: boolean | null
    isFollowing: boolean | null
    createDate: Date
    updateDate: Date
}

export interface ProfileSettingsRequest {

    bio?: string
    isPrivateAccount?: boolean
    isNotificationsMuted?: boolean
    isAllowPublicGroupChatInvite?: boolean
    isAllowPublicMessageRequests?: boolean
    isAllowPublicComments?: boolean
    isHideLikeCounts?: boolean

}

export interface ProfileSettingsResponse {

    bio?: string
    blockedUserIds: Array<ResId>
    isPrivateAccount?: boolean
    isNotificationsMuted?: boolean
    isAllowPublicGroupChatInvite?: boolean
    isAllowPublicMessageRequests?: boolean
    isAllowPublicComments?: boolean
    isHideLikeCounts?: boolean

}



export type UserListResponse = ContentResponse<UserSchema>
export type PagedUserResponse = PagedResponse<UserSchema>