import { z } from "zod";
import { BaseSchema, PageContentSchema, PageSchema, ResIdSchema } from "./common";
import { PhotoResponseSchema } from "./photo";

export const StatusType = {
    ONLINE: "ONLINE",
    OFFLINE: "OFFLINE"
} as const;

export const StatusTypeSchema = z.nativeEnum(StatusType);

export const ProfileSettingsRequestSchema = z.object({
    bio: z.string().optional(),
    isPrivateAccount: z.boolean().optional(),
    isNotificationsMuted: z.boolean().optional(),
    isAllowPublicGroupChatInvite: z.boolean().optional(),
    isAllowPublicMessageRequests: z.boolean().optional(),
    isAllowPublicComments: z.boolean().optional(),
    isHideLikeCounts: z.boolean().optional(),
});

export const ProfileSettingsResponseSchema = BaseSchema.extend({
    blockedUserIds: z.array(ResIdSchema),
}).and(ProfileSettingsRequestSchema);

export const UserResponseSchema = BaseSchema.extend({
    bio: z.string(),
    role: z.string(),
    username: z.string(),
    email: z.string().email(),
    photo: PhotoResponseSchema.optional(),
    isPrivateAccount: z.boolean(),
    isFollower: z.boolean().nullable(),
    isFollowing: z.boolean().nullable(),
    settings: ProfileSettingsResponseSchema.optional(),
});

export const UserRepresentationSchema = z.object({
    email: z.string().email().min(1).max(32),
    firstname: z.string(),
    lastname: z.string(),
    statusType: StatusTypeSchema,
    username: z.string(),
});

export const UserProfileResponseSchema = UserResponseSchema.extend({
    settings: ProfileSettingsResponseSchema
}).omit({
    isFollower: true,
    isFollowing: true
});

export const UserListSchema = PageContentSchema(UserResponseSchema);
export const UserPageSchema = PageSchema(UserResponseSchema);

export type StatusType = z.infer<typeof StatusTypeSchema>;
export type ProfileSettingsRequest = z.infer<typeof ProfileSettingsRequestSchema>;
export type ProfileSettingsResponse = z.infer<typeof ProfileSettingsResponseSchema>;
export type UserResponse = z.infer<typeof UserResponseSchema>;
export type UserRepresentation = z.infer<typeof UserRepresentationSchema>;
export type UserProfileResponse = z.infer<typeof UserProfileResponseSchema>;
export type UserList = z.infer<typeof UserListSchema>;
export type UserPage = z.infer<typeof UserPageSchema>;
